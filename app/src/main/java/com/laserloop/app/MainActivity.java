
package com.laserloop.app;

import android.app.Activity;
import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import com.my.target.ads.InterstitialAd;
import com.my.target.ads.Reward;
import com.my.target.ads.RewardedAd;
import com.my.target.common.models.IAdLoadingError;

public class MainActivity extends Activity {
    private static final int INTERSTITIAL_SLOT = 2153616;
    private static final int REWARDED_SLOT = 2153619;

    private WebView webView;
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
                interstitialAd = new InterstitialAd(
                    INTERSTITIAL_SLOT,
                    MainActivity.this
                );

                interstitialAd.setListener2(
                    new InterstitialAd.InterstitialAdListener2() {
                        @Override
                        public void onLoad(InterstitialAd ad) {
                            if (interstitialRequested) {
                                ad.show();
                            }
                        }

                        @Override
                        public void onFailedToShow(InterstitialAd ad) {
                            notifyInterstitialUnavailable();
                        }

                        @Override
                        public void onDisplay(InterstitialAd ad) {
                        }

                        @Override
                        public void onNoAd(
                            IAdLoadingError error,
                            InterstitialAd ad
                        ) {
                            notifyInterstitialUnavailable();
                        }

                        @Override
                        public void onClose(InterstitialAd ad) {
                            interstitialRequested = false;
                            interstitialAd = null;
                            callJavaScript(
                                "window.onInterstitialAdClosed && window.onInterstitialAdClosed();"
                            );
                        }
                    }
                );

                interstitialAd.load();
            });
        }

        @JavascriptInterface
        public void showRewardedAd() {
            runOnUiThread(() -> {
                if (rewardedRequested) return;

                rewardedRequested = true;
                rewardEarned = false;

                rewardedAd = new RewardedAd(
                    REWARDED_SLOT,
                    MainActivity.this
                );

                rewardedAd.setListener(
                    new RewardedAd.RewardedAdListener() {
                        @Override
                        public void onLoad(RewardedAd ad) {
                            if (rewardedRequested) {
                                ad.show();
                            }
                        }

                        @Override
                        public void onClick(RewardedAd ad) {
                        }

                        @Override
                        public void onFailedToShow(RewardedAd ad) {
                            notifyRewardedUnavailable();
                        }

                        @Override
                        public void onDisplay(RewardedAd ad) {
                        }

                        @Override
                        public void onDismiss(RewardedAd ad) {
                            rewardedRequested = false;
                            rewardedAd = null;

                            if (!rewardEarned) {
                                callJavaScript(
                                    "window.onRewardedAdUnavailable && window.onRewardedAdUnavailable();"
                                );
                            }
                        }

                        @Override
                        public void onNoAd(
                            IAdLoadingError error,
                            RewardedAd ad
                        ) {
                            notifyRewardedUnavailable();
                        }

                        @Override
                        public void onReward(
                            Reward reward,
                            RewardedAd ad
                        ) {
                            if (!rewardEarned) {
                                rewardEarned = true;
                                callJavaScript(
                                    "window.onRewardedAdCompleted && window.onRewardedAdCompleted();"
                                );
                            }
                        }
                    }
                );

                rewardedAd.load();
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
            interstitialAd.dismiss();
            interstitialAd = null;
        }

        if (rewardedAd != null) {
            rewardedAd.dismiss();
            rewardedAd = null;
        }

        if (webView != null) {
            webView.destroy();
            webView = null;
        }

        super.onDestroy();
    }
}
