
package com.laserloop.app;

import android.app.Activity;
import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import com.yandex.mobile.ads.common.AdRequest;
import com.yandex.mobile.ads.common.AdRequestError;
import com.yandex.mobile.ads.common.AdError;
import com.yandex.mobile.ads.common.ImpressionData;
import com.yandex.mobile.ads.rewarded.Reward;

import com.yandex.mobile.ads.interstitial.InterstitialAd;
import com.yandex.mobile.ads.interstitial.InterstitialAdLoader;
import com.yandex.mobile.ads.interstitial.InterstitialAdLoadListener;
import com.yandex.mobile.ads.interstitial.InterstitialAdEventListener;

import com.yandex.mobile.ads.rewarded.RewardedAd;
import com.yandex.mobile.ads.rewarded.RewardedAdLoader;
import com.yandex.mobile.ads.rewarded.RewardedAdLoadListener;
import com.yandex.mobile.ads.rewarded.RewardedAdEventListener;

public class MainActivity extends Activity {

    private static final String INTERSTITIAL_ID = "R-M-20672650-1";
    private static final String REWARDED_ID = "R-M-20672650-2";

    private WebView webView;

    private InterstitialAdLoader interstitialLoader;
    private RewardedAdLoader rewardedLoader;

    private InterstitialAd interstitialAd;
    private RewardedAd rewardedAd;

    private boolean interstitialRequested = false;
    private boolean rewardedRequested = false;
    private boolean rewardEarned = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        getWindow().setFlags(
            WindowManager.LayoutParams.FLAG_FULLSCREEN,
            WindowManager.LayoutParams.FLAG_FULLSCREEN
        );

        interstitialLoader = new InterstitialAdLoader(this);
        rewardedLoader = new RewardedAdLoader(this);

        webView = new WebView(this);
        webView.setBackgroundColor(0xFF070A14);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setMediaPlaybackRequiresUserGesture(false);

        webView.setWebViewClient(new WebViewClient());
        webView.addJavascriptInterface(new AdsBridge(), "AndroidAds");

        setContentView(webView);
        webView.loadUrl("file:///android_asset/index.html");
    }

    private void callJavaScript(String script) {
        runOnUiThread(() -> {
            if (webView != null) {
                webView.evaluateJavascript(script, null);
            }
        });
    }

    private void notifyInterstitialUnavailable() {
        interstitialRequested = false;
        interstitialAd = null;
        callJavaScript(
            "window.onInterstitialAdUnavailable && window.onInterstitialAdUnavailable();"
        );
    }

    private void notifyInterstitialClosed() {
        interstitialRequested = false;
        interstitialAd = null;
        callJavaScript(
            "window.onInterstitialAdClosed && window.onInterstitialAdClosed();"
        );
    }

    private void notifyRewardedUnavailable() {
        rewardedRequested = false;
        rewardedAd = null;
        callJavaScript(
            "window.onRewardedAdUnavailable && window.onRewardedAdUnavailable();"
        );
    }

    public class AdsBridge {

        @JavascriptInterface
        public void showInterstitialAd() {
            runOnUiThread(() -> {
                if (interstitialRequested) return;

                interstitialRequested = true;

                AdRequest request = new AdRequest.Builder(INTERSTITIAL_ID).build();

                interstitialLoader.loadAd(request, new InterstitialAdLoadListener() {

                    @Override
                    public void onAdLoaded(InterstitialAd ad) {
                        interstitialAd = ad;

                        ad.setAdEventListener(new InterstitialAdEventListener() {

                            @Override
                            public void onAdShown() {}

                            @Override
                            public void onAdFailedToShow(AdError error) {
                                if (interstitialAd != null) {
                                    interstitialAd.setAdEventListener(null);
                                }
                                notifyInterstitialUnavailable();
                            }

                            @Override
                            public void onAdDismissed() {
                                if (interstitialAd != null) {
                                    interstitialAd.setAdEventListener(null);
                                }
                                notifyInterstitialClosed();
                            }

                            @Override
                            public void onAdClicked() {}

                            @Override
                            public void onAdImpression(ImpressionData data) {}
                        });

                        ad.show(MainActivity.this);
                    }

                    @Override
                    public void onAdFailedToLoad(AdRequestError error) {
                        notifyInterstitialUnavailable();
                    }
                });
            });
        }

        @JavascriptInterface
        public void showRewardedAd() {
            runOnUiThread(() -> {
                if (rewardedRequested) return;

                rewardedRequested = true;
                rewardEarned = false;

                AdRequest request = new AdRequest.Builder(REWARDED_ID).build();

                rewardedLoader.loadAd(request, new RewardedAdLoadListener() {

                    @Override
                    public void onAdLoaded(RewardedAd ad) {
                        rewardedAd = ad;

                        ad.setAdEventListener(new RewardedAdEventListener() {

                            @Override
                            public void onAdShown() {}

                            @Override
                            public void onAdFailedToShow(AdError error) {
                                if (rewardedAd != null) {
                                    rewardedAd.setAdEventListener(null);
                                }
                                notifyRewardedUnavailable();
                            }

                            @Override
                            public void onAdDismissed() {
                                if (rewardedAd != null) {
                                    rewardedAd.setAdEventListener(null);
                                }

                                rewardedAd = null;
                                rewardedRequested = false;

                                if (!rewardEarned) {
                                    callJavaScript(
                                        "window.onRewardedAdUnavailable && window.onRewardedAdUnavailable();"
                                    );
                                }
                            }

                            @Override
                            public void onAdClicked() {}

                            @Override
                            public void onAdImpression(ImpressionData data) {}

                            @Override
                            public void onRewarded(Reward reward) {
                                if (!rewardEarned) {
                                    rewardEarned = true;
                                    callJavaScript(
                                        "window.onRewardedAdCompleted && window.onRewardedAdCompleted();"
                                    );
                                }
                            }
                        });

                        ad.show(MainActivity.this);
                    }

                    @Override
                    public void onAdFailedToLoad(AdRequestError error) {
                        notifyRewardedUnavailable();
                    }
                });
            });
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null) {
            webView.evaluateJavascript(
                "document.getElementById('btn-game-menu')?.click();",
                null
            );
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (interstitialAd != null) {
            interstitialAd.setAdEventListener(null);
            interstitialAd = null;
        }

        if (rewardedAd != null) {
            rewardedAd.setAdEventListener(null);
            rewardedAd = null;
        }

        interstitialLoader = null;
        rewardedLoader = null;

        if (webView != null) {
            webView.destroy();
            webView = null;
        }

        super.onDestroy();
    }
}
