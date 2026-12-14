// Laureat — natywna powłoka iOS.
// Hostuje interfejs (pliki z katalogu www w paczce) w WKWebView i udostępnia mu mostek natywny.
// Napisana w Objective-C, aby dało się ją skompilować bez Maca (clang + iOS SDK, patrz ios/build-linux.sh).

#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>

static NSString *const kScheme = @"laureat";

#pragma mark - Serwowanie plików z paczki pod adresem laureat://app/…

@interface LRBundleSchemeHandler : NSObject <WKURLSchemeHandler>
@end

@implementation LRBundleSchemeHandler {
    NSString *_root;
}

- (instancetype)init {
    if ((self = [super init])) {
        NSString *base = [[NSBundle mainBundle] resourcePath] ?: [[NSBundle mainBundle] bundlePath];
        _root = [[base stringByAppendingPathComponent:@"www"] stringByStandardizingPath];
    }
    return self;
}

+ (NSString *)mimeFor:(NSString *)ext {
    static NSDictionary *map;
    static dispatch_once_t once;
    dispatch_once(&once, ^{
        map = @{
            @"html": @"text/html; charset=utf-8",
            @"js": @"text/javascript; charset=utf-8",
            @"mjs": @"text/javascript; charset=utf-8",
            @"css": @"text/css; charset=utf-8",
            @"json": @"application/json; charset=utf-8",
            @"webmanifest": @"application/json; charset=utf-8",
            @"svg": @"image/svg+xml",
            @"png": @"image/png",
            @"jpg": @"image/jpeg",
            @"jpeg": @"image/jpeg",
            @"woff2": @"font/woff2",
            @"woff": @"font/woff",
            @"ttf": @"font/ttf",
            @"txt": @"text/plain; charset=utf-8",
        };
    });
    return map[ext.lowercaseString] ?: @"application/octet-stream";
}

- (void)webView:(WKWebView *)webView startURLSchemeTask:(id<WKURLSchemeTask>)task {
    NSURL *url = task.request.URL;
    if (!url) return;
    NSString *path = url.path;
    if (path.length == 0 || [path isEqualToString:@"/"]) path = @"/index.html";
    NSString *file = [[_root stringByAppendingPathComponent:[path substringFromIndex:1]] stringByStandardizingPath];
    NSData *data = nil;
    if ([file hasPrefix:_root]) data = [NSData dataWithContentsOfFile:file];

    if (!data) {
        NSHTTPURLResponse *r = [[NSHTTPURLResponse alloc] initWithURL:url statusCode:404 HTTPVersion:@"HTTP/1.1" headerFields:@{}];
        [task didReceiveResponse:r];
        [task didReceiveData:[NSData data]];
        [task didFinish];
        return;
    }
    NSDictionary *headers = @{
        @"Content-Type": [LRBundleSchemeHandler mimeFor:file.pathExtension],
        @"Content-Length": [NSString stringWithFormat:@"%lu", (unsigned long)data.length],
        @"Cache-Control": @"no-cache",
        @"Access-Control-Allow-Origin": @"*",
    };
    NSHTTPURLResponse *r = [[NSHTTPURLResponse alloc] initWithURL:url statusCode:200 HTTPVersion:@"HTTP/1.1" headerFields:headers];
    [task didReceiveResponse:r];
    [task didReceiveData:data];
    [task didFinish];
}

- (void)webView:(WKWebView *)webView stopURLSchemeTask:(id<WKURLSchemeTask>)task {
}

@end

#pragma mark - Kontroler z WKWebView i mostkiem JS ↔ iOS

@interface LRWebViewController : UIViewController <WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandlerWithReply>
@property (nonatomic, strong) WKWebView *webView;
@end

@implementation LRWebViewController

- (NSURL *)stateURL {
    NSURL *docs = [[NSFileManager defaultManager] URLsForDirectory:NSDocumentDirectory inDomains:NSUserDomainMask].firstObject;
    return [docs URLByAppendingPathComponent:@"laureat-postep.json"];
}

- (void)loadView {
    WKWebViewConfiguration *config = [WKWebViewConfiguration new];
    [config setURLSchemeHandler:[LRBundleSchemeHandler new] forURLScheme:kScheme];
    WKUserContentController *ucc = [WKUserContentController new];
    [ucc addScriptMessageHandlerWithReply:self contentWorld:WKContentWorld.pageWorld name:@"native"];
    config.userContentController = ucc;
    config.websiteDataStore = WKWebsiteDataStore.defaultDataStore;
    config.allowsInlineMediaPlayback = YES;

    WKWebView *wv = [[WKWebView alloc] initWithFrame:CGRectZero configuration:config];
    wv.navigationDelegate = self;
    wv.UIDelegate = self;
    wv.allowsBackForwardNavigationGestures = YES;
    wv.allowsLinkPreview = NO;
    wv.opaque = NO;
    wv.backgroundColor = UIColor.systemBackgroundColor;
    wv.scrollView.backgroundColor = UIColor.systemBackgroundColor;
    wv.scrollView.contentInsetAdjustmentBehavior = UIScrollViewContentInsetAdjustmentNever;
    wv.scrollView.bounces = NO;
    // Web Inspector (Safari → Programowanie) od iOS 16.4; bez @available, bo kompilujemy bez compiler-rt.
    if ([wv respondsToSelector:NSSelectorFromString(@"setInspectable:")]) {
        [wv setValue:@YES forKey:@"inspectable"];
    }
    self.webView = wv;
    self.view = wv;
}

- (void)viewDidLoad {
    [super viewDidLoad];
    NSURL *url = [NSURL URLWithString:[NSString stringWithFormat:@"%@://app/index.html", kScheme]];
    [self.webView loadRequest:[NSURLRequest requestWithURL:url]];
}

- (UIStatusBarStyle)preferredStatusBarStyle {
    return UIStatusBarStyleDefault;
}

#pragma mark Nawigacja — linki zewnętrzne w Safari

static BOOL LRIsExternal(NSURL *url) {
    NSString *s = url.scheme.lowercaseString;
    return [s isEqualToString:@"http"] || [s isEqualToString:@"https"] || [s isEqualToString:@"mailto"] || [s isEqualToString:@"tel"];
}

- (void)webView:(WKWebView *)webView decidePolicyForNavigationAction:(WKNavigationAction *)action decisionHandler:(void (^)(WKNavigationActionPolicy))decisionHandler {
    NSURL *url = action.request.URL;
    if (url && LRIsExternal(url)) {
        [UIApplication.sharedApplication openURL:url options:@{} completionHandler:nil];
        decisionHandler(WKNavigationActionPolicyCancel);
        return;
    }
    decisionHandler(WKNavigationActionPolicyAllow);
}

- (WKWebView *)webView:(WKWebView *)webView createWebViewWithConfiguration:(WKWebViewConfiguration *)configuration forNavigationAction:(WKNavigationAction *)action windowFeatures:(WKWindowFeatures *)windowFeatures {
    if (action.request.URL) [UIApplication.sharedApplication openURL:action.request.URL options:@{} completionHandler:nil];
    return nil;
}

- (void)webViewWebContentProcessDidTerminate:(WKWebView *)webView {
    [webView reload];
}

#pragma mark Mostek

- (void)userContentController:(WKUserContentController *)ucc didReceiveScriptMessage:(WKScriptMessage *)message replyHandler:(void (^)(id _Nullable, NSString *_Nullable))reply {
    NSDictionary *body = [message.body isKindOfClass:NSDictionary.class] ? message.body : nil;
    NSString *cmd = [body[@"cmd"] isKindOfClass:NSString.class] ? body[@"cmd"] : nil;
    if (!cmd) { reply(nil, @"Nieprawidłowe wywołanie"); return; }

    if ([cmd isEqualToString:@"haptic"]) {
        [self haptic:[body[@"kind"] isKindOfClass:NSString.class] ? body[@"kind"] : @"light"];
        reply(@YES, nil);
    } else if ([cmd isEqualToString:@"saveState"]) {
        NSString *json = [body[@"json"] isKindOfClass:NSString.class] ? body[@"json"] : nil;
        if (!json) { reply(nil, @"Brak danych"); return; }
        NSError *err = nil;
        BOOL ok = [[json dataUsingEncoding:NSUTF8StringEncoding] writeToURL:[self stateURL] options:NSDataWritingAtomic error:&err];
        if (ok) reply(@YES, nil); else reply(nil, err.localizedDescription ?: @"Błąd zapisu");
    } else if ([cmd isEqualToString:@"loadState"]) {
        NSString *text = [NSString stringWithContentsOfURL:[self stateURL] encoding:NSUTF8StringEncoding error:nil];
        reply(text ?: (id)NSNull.null, nil);
    } else if ([cmd isEqualToString:@"share"]) {
        NSString *name = [body[@"name"] isKindOfClass:NSString.class] ? body[@"name"] : @"laureat.json";
        NSString *text = [body[@"text"] isKindOfClass:NSString.class] ? body[@"text"] : @"";
        [self shareName:name text:text];
        reply(@YES, nil);
    } else if ([cmd isEqualToString:@"fetch"]) {
        NSString *s = [body[@"url"] isKindOfClass:NSString.class] ? body[@"url"] : nil;
        NSURL *url = s ? [NSURL URLWithString:s] : nil;
        if (!url) { reply(@{@"ok": @NO, @"error": @"Zły adres"}, nil); return; }
        NSMutableURLRequest *req = [NSMutableURLRequest requestWithURL:url];
        req.cachePolicy = NSURLRequestReloadIgnoringLocalCacheData;
        req.timeoutInterval = 30;
        [[NSURLSession.sharedSession dataTaskWithRequest:req completionHandler:^(NSData *data, NSURLResponse *response, NSError *error) {
            NSInteger code = [response isKindOfClass:NSHTTPURLResponse.class] ? ((NSHTTPURLResponse *)response).statusCode : 0;
            NSDictionary *result;
            if (error) {
                result = @{@"ok": @NO, @"error": error.localizedDescription ?: @"Błąd sieci"};
            } else if (code >= 200 && code < 300 && data) {
                NSString *text = [[NSString alloc] initWithData:data encoding:NSUTF8StringEncoding] ?: @"";
                result = @{@"ok": @YES, @"text": text};
            } else {
                result = @{@"ok": @NO, @"error": [NSString stringWithFormat:@"HTTP %ld", (long)code]};
            }
            dispatch_async(dispatch_get_main_queue(), ^{ reply(result, nil); });
        }] resume];
    } else if ([cmd isEqualToString:@"open"]) {
        NSString *s = [body[@"url"] isKindOfClass:NSString.class] ? body[@"url"] : nil;
        NSURL *url = s ? [NSURL URLWithString:s] : nil;
        if (url) [UIApplication.sharedApplication openURL:url options:@{} completionHandler:nil];
        reply(@YES, nil);
    } else if ([cmd isEqualToString:@"theme"]) {
        NSString *mode = [body[@"mode"] isKindOfClass:NSString.class] ? body[@"mode"] : @"auto";
        UIUserInterfaceStyle style = [mode isEqualToString:@"dark"] ? UIUserInterfaceStyleDark
            : ([mode isEqualToString:@"light"] ? UIUserInterfaceStyleLight : UIUserInterfaceStyleUnspecified);
        self.view.window.overrideUserInterfaceStyle = style;
        reply(@YES, nil);
    } else if ([cmd isEqualToString:@"info"]) {
        NSDictionary *info = NSBundle.mainBundle.infoDictionary ?: @{};
        reply(@{
            @"platform": @"ios",
            @"version": info[@"CFBundleShortVersionString"] ?: @"",
            @"build": info[@"CFBundleVersion"] ?: @"",
            @"system": UIDevice.currentDevice.systemVersion ?: @"",
        }, nil);
    } else {
        reply(nil, [NSString stringWithFormat:@"Nieznane polecenie: %@", cmd]);
    }
}

- (void)haptic:(NSString *)kind {
    if ([kind isEqualToString:@"success"]) {
        [[UINotificationFeedbackGenerator new] notificationOccurred:UINotificationFeedbackTypeSuccess];
    } else if ([kind isEqualToString:@"error"]) {
        [[UINotificationFeedbackGenerator new] notificationOccurred:UINotificationFeedbackTypeError];
    } else if ([kind isEqualToString:@"warning"]) {
        [[UINotificationFeedbackGenerator new] notificationOccurred:UINotificationFeedbackTypeWarning];
    } else if ([kind isEqualToString:@"select"]) {
        [[UISelectionFeedbackGenerator new] selectionChanged];
    } else if ([kind isEqualToString:@"medium"]) {
        [[[UIImpactFeedbackGenerator alloc] initWithStyle:UIImpactFeedbackStyleMedium] impactOccurred];
    } else if ([kind isEqualToString:@"heavy"]) {
        [[[UIImpactFeedbackGenerator alloc] initWithStyle:UIImpactFeedbackStyleHeavy] impactOccurred];
    } else {
        [[[UIImpactFeedbackGenerator alloc] initWithStyle:UIImpactFeedbackStyleLight] impactOccurred];
    }
}

- (void)shareName:(NSString *)name text:(NSString *)text {
    NSString *safe = [name stringByReplacingOccurrencesOfString:@"/" withString:@"-"];
    NSURL *url = [[NSURL fileURLWithPath:NSTemporaryDirectory()] URLByAppendingPathComponent:safe];
    if (![[text dataUsingEncoding:NSUTF8StringEncoding] writeToURL:url options:NSDataWritingAtomic error:nil]) return;
    UIActivityViewController *activity = [[UIActivityViewController alloc] initWithActivityItems:@[url] applicationActivities:nil];
    UIPopoverPresentationController *pop = activity.popoverPresentationController;
    if (pop) {
        pop.sourceView = self.view;
        pop.sourceRect = CGRectMake(CGRectGetMidX(self.view.bounds), CGRectGetMaxY(self.view.bounds) - 80, 1, 1);
    }
    [self presentViewController:activity animated:YES completion:nil];
}

@end

#pragma mark - Aplikacja

@interface LRAppDelegate : UIResponder <UIApplicationDelegate>
@property (nonatomic, strong) UIWindow *window;
@end

@implementation LRAppDelegate

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {
    self.window = [[UIWindow alloc] initWithFrame:UIScreen.mainScreen.bounds];
    self.window.backgroundColor = UIColor.systemBackgroundColor;
    self.window.rootViewController = [LRWebViewController new];
    [self.window makeKeyAndVisible];
    return YES;
}

@end

int main(int argc, char *argv[]) {
    @autoreleasepool {
        return UIApplicationMain(argc, argv, nil, NSStringFromClass(LRAppDelegate.class));
    }
}
