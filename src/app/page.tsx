"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

// 图片列表 - 从 icons/folder1 中选择一些图片
const imageList = [
  "/icons/folder1/Pop-ups-icon@3x.png",
  "/icons/folder1/accountCardBg@3x.png",
  "/icons/folder1/accountMore@3x.png",
  "/icons/folder1/addAddressBookIcon@3x.png",
  "/icons/folder1/addNetwork@3x.png",
  "/icons/folder1/addPayee@3x.png",
  "/icons/folder1/addressBook@3x.png",
  "/icons/folder1/addressBookIcon@3x.png",
  "/icons/folder1/addressInfoAccount@3x.png",
  "/icons/folder1/addressInfoContract@3x.png",
  "/icons/folder1/addressInfoLocalAccount@3x.png",
  "/icons/folder1/addressInfoRisk@3x.png",
  "/icons/folder1/addressInfoWarn@3x.png",
  "/icons/folder1/addressTagAddress@3x.png",
  "/icons/folder1/addressTagContact@3x.png",
  "/icons/folder1/approveArrowRight@3x.png",
  "/icons/folder1/arbitrumNetworkLogo@3x.png",
  "/icons/folder1/arrow@3x.png",
  "/icons/folder1/arrowRightBlue@3x.png",
  "/icons/folder1/arrowRightGray@3x.png",
  "/icons/folder1/arrowRightGrayWithBorder@3x.png",
  "/icons/folder1/arrowRightWhite@3x.png",
  "/icons/folder1/backToHome@3x.png",
  "/icons/folder1/backup@3x.png",
  "/icons/folder1/backupMnemonic@3x.png",
  "/icons/folder1/backupNote@3x.png",
  "/icons/folder1/bchLogo@3x.png",
  "/icons/folder1/bitWarning@3x.png",
  "/icons/folder1/bluetoothBlack@3x.png",
  "/icons/folder1/btcLogo@3x.png",
  "/icons/folder1/camera@3x.png",
  "/icons/folder1/changeDirection@3x.png",
  "/icons/folder1/changeLanguage@3x.png",
  "/icons/folder1/changeToken@3x.png",
  "/icons/folder1/changeTokenRound@3x.png",
  "/icons/folder1/changeWaiting@3x.png",
  "/icons/folder1/checkFailed@3x.png",
  "/icons/folder1/checkedBlue@3x.png",
  "/icons/folder1/chevronRight@3x.png",
  "/icons/folder1/chevronRightGray@3x.png",
  "/icons/folder1/circlePlus@3x.png",
  "/icons/folder1/circlePlusGray@3x.png",
  "/icons/folder1/circleSub@3x.png",
  "/icons/folder1/circleSubGray@3x.png",
  "/icons/folder1/ckbLogo@3x.png",
  "/icons/folder1/coin@3x.png",
  "/icons/folder1/coingecko@3x.png",
  "/icons/folder1/coinmarketcap@3x.png",
  "/icons/folder1/connected@3x.png",
  "/icons/folder1/contactPlaceholder@3x.png",
  "/icons/folder1/contractFee@3x.png",
  "/icons/folder1/cosmosLogo@3x.png",
  "/icons/folder1/countdown@3x.png",
  "/icons/folder1/cpu@3x.png",
  "/icons/folder1/cpu_rent@3x.png",
  "/icons/folder1/customNodeLogo@3x.png",
  "/icons/folder1/dappIcon@3x.png",
  "/icons/folder1/dappIconDefault@3x.png",
  "/icons/folder1/dappSubmit@3x.png",
  "/icons/folder1/dappUsage@3x.png",
  "/icons/folder1/darkGrayCircle@3x.png",
  "/icons/folder1/defaultDappIcon@3x.png",
  "/icons/folder1/defaultDappiOSIcon@3x.png",
  "/icons/folder1/defaultTokenIcon@3x.png",
  "/icons/folder1/defaultTokenLogo@3x.png",
  "/icons/folder1/depositBridge@3x.png",
  "/icons/folder1/depositBuy@3x.png",
  "/icons/folder1/depositExchanges@3x.png",
  "/icons/folder1/depositWallet@3x.png",
  "/icons/folder1/dialogInfo@3x.png",
  "/icons/folder1/dogeLogo@3x.png",
  "/icons/folder1/downBlack@3x.png",
  "/icons/folder1/downBlue@3x.png",
  "/icons/folder1/downloadApplet@3x.png",
  "/icons/folder1/dragBars@3x.png",
  "/icons/folder1/dusd@3x.png",
  "/icons/folder1/eosLogo@3x.png",
  "/icons/folder1/eosNotFound@3x.png",
  "/icons/folder1/eosRegister@3x.png",
  "/icons/folder1/eth2@3x.png",
  "/icons/folder1/eth2ArrowWhite@3x.png",
  "/icons/folder1/eth2Guide1@3x.png",
  "/icons/folder1/eth2Guide2@3x.png",
  "/icons/folder1/eth2Guide3@3x.png",
  "/icons/folder1/eth2StakingLogo@3x.png",
  "/icons/folder1/ethDefaultTokenLogo@3x.png",
  "/icons/folder1/ethLogo@3x.png",
  "/icons/folder1/exchange-arrow@3x.png",
  "/icons/folder1/exchange-bottom@3x.png",
  "/icons/folder1/exchange-right@3x.png",
  "/icons/folder1/exchangeEllipse@3x.png",
  "/icons/folder1/exchangeSwitch@3x.png",
  "/icons/folder1/faceIDRound@3x.png",
  "/icons/folder1/feedback@3x.png",
  "/icons/folder1/feedbackIcon@3x.png",
  "/icons/folder1/filecoinLogo@3x.png",
  "/icons/folder1/fingerPrintRound@3x.png",
  "/icons/folder1/forward@3x.png",
  "/icons/folder1/functionBarPlaceholder@3x.png",
  "/icons/folder1/functionSend@3x.png",
  "/icons/folder1/global@3x.png",
  "/icons/folder1/gps@3x.png",
  "/icons/folder1/greenDot@3x.png",
  "/icons/folder1/greenShield@3x.png",
  "/icons/folder1/greyDown@3x.png",
  "/icons/folder1/greyRight@3x.png",
  "/icons/folder1/helpBlackMin@3x.png",
  "/icons/folder1/imKeyBG@3x.png",
  "/icons/folder1/imKeyBannerBackground@3x.png",
  "/icons/folder1/imKeyBannerChevron@3x.png",
  "/icons/folder1/imKeyBannerIcon@3x.png",
  "/icons/folder1/imKeyLog@3x.png",
  "/icons/folder1/imKeySearchAD@3x.png",
  "/icons/folder1/imTokenLogo@3x.png",
  "/icons/folder1/imkey@3x.png",
  "/icons/folder1/imkeyNear@3x.png",
  "/icons/folder1/imkeyimToken@3x.png",
  "/icons/folder1/imtoken-bg-logo@3x.png",
  "/icons/folder1/imtoken-logo-white@3x.png",
  "/icons/folder1/inputAlert@3x.png",
  "/icons/folder1/key@3x.png",
  "/icons/folder1/kusamaLogo@3x.png",
  "/icons/folder1/landing1@3x.png",
  "/icons/folder1/landing2@3x.png",
  "/icons/folder1/landing3@3x.png",
  "/icons/folder1/loading@3x.png",
  "/icons/folder1/loadingGray@3x.png",
  "/icons/folder1/loadingWhite@3x.png",
  "/icons/folder1/logoQRCode@3x.png",
  "/icons/folder1/ltcLogo@3x.png",
  "/icons/folder1/multiSignature@3x.png",
  "/icons/folder1/network@3x.png",
  "/icons/folder1/networkMore@3x.png",
  "/icons/folder1/networkUnknown@3x.png",
  "/icons/folder1/new@3x.png",
  "/icons/folder1/newFlag@3x.png",
  "/icons/folder1/next@3x.png",
  "/icons/folder1/nftFullViewCloseButton@3x.png",
  "/icons/folder1/nftPlaceHolder@3x.png",
  "/icons/folder1/nftTinyPlaceholder@3x.png",
  "/icons/folder1/nftTradeModalUnavailable@3x.png",
  "/icons/folder1/noDapps@3x.png",
  "/icons/folder1/offlineSign@3x.png",
  "/icons/folder1/offlineSignerIntro@3x.png",
  "/icons/folder1/optimismNetworkLogo@3x.png",
  "/icons/folder1/oval@3x.png",
  "/icons/folder1/ovalGreen@3x.png",
  "/icons/folder1/ovalGreenRound@3x.png",
  "/icons/folder1/ovalRed@3x.png",
  "/icons/folder1/ovalYellow@3x.png",
  "/icons/folder1/paymentSettingEN@3x.png",
  "/icons/folder1/paymentSettingZH@3x.png",
  "/icons/folder1/paymentSettingZHTW@3x.png",
  "/icons/folder1/placeholder@3x.png",
  "/icons/folder1/placeholderNoConnection@3x.png",
  "/icons/folder1/placeholderNoResult@3x.png",
  "/icons/folder1/placeholderSafety@3x.png",
  "/icons/folder1/plusBlue@3x.png",
  "/icons/folder1/polkadotLogo@3x.png",
  "/icons/folder1/postmark@3x.png",
  "/icons/folder1/powered-by-tokenlon@3x.png",
  "/icons/folder1/poweredByDebank@3x.png",
  "/icons/folder1/previewRight@3x.png",
  "/icons/folder1/progressFinished@3x.png",
  "/icons/folder1/progressTerminated@3x.png",
  "/icons/folder1/qRcode@3x.png",
  "/icons/folder1/quizEntryEn@3x.png",
  "/icons/folder1/quizEntryZhCn@3x.png",
  "/icons/folder1/quizEntryZhTw@3x.png",
  "/icons/folder1/rateCharts@3x.png",
  "/icons/folder1/rateChartsGray@3x.png",
  "/icons/folder1/recordExchange@3x.png",
  "/icons/folder1/recordFailed@3x.png",
  "/icons/folder1/recordInCancel@3x.png",
  "/icons/folder1/recordInvalid@3x.png",
  "/icons/folder1/recordLoading@3x.png",
  "/icons/folder1/recordTimeout@3x.png",
  "/icons/folder1/recordUnBoardCase@3x.png",
  "/icons/folder1/redLight@3x.png",
  "/icons/folder1/redWarn@3x.png",
  "/icons/folder1/releaseNoteFeature1@3x.png",
  "/icons/folder1/releaseNoteFeature2@3x.png",
  "/icons/folder1/releaseNoteFeature3@3x.png",
  "/icons/folder1/releaseNoteFeature4@3x.png",
  "/icons/folder1/remove@3x.png",
  "/icons/folder1/revokeApprove@3x.png",
  "/icons/folder1/rightArrow@3x.png",
  "/icons/folder1/riskBlockIcon@3x.png",
  "/icons/folder1/riskInfo@3x.png",
  "/icons/folder1/riskInfoBlue@3x.png",
  "/icons/folder1/riskRawDataIcon@3x.png",
  "/icons/folder1/riskToken@3x.png",
  "/icons/folder1/riskWarning@3x.png",
  "/icons/folder1/riskWarningIcon@3x.png",
  "/icons/folder1/rivoCard@3x.png",
  "/icons/folder1/rivoCardBg@3x.png",
  "/icons/folder1/rpcLoading@3x.png",
  "/icons/folder1/safe@3x.png",
  "/icons/folder1/scanLine@3x.png",
  "/icons/folder1/scannerScan@3x.png",
  "/icons/folder1/scannerWalletAddress@3x.png",
  "/icons/folder1/scannerWalletConnect@3x.png",
  "/icons/folder1/share@3x.png",
  "/icons/folder1/shareDark@3x.png",
  "/icons/folder1/shareDarkGray@3x.png",
  "/icons/folder1/shevron@3x.png",
  "/icons/folder1/shevronSmall@3x.png",
  "/icons/folder1/signFlowBehavior@3x.png",
  "/icons/folder1/signFlowEoaDefault@3x.png",
  "/icons/folder1/signFlowUnknownContract@3x.png",
  "/icons/folder1/slideConfig@3x.png",
  "/icons/folder1/slippage@3x.png",
  "/icons/folder1/solidArrowRightDark@3x.png",
  "/icons/folder1/solidSuggested@3x.png",
  "/icons/folder1/sort@3x.png",
  "/icons/folder1/sortDefault@3x.png",
  "/icons/folder1/sortDown@3x.png",
  "/icons/folder1/sortUp@3x.png",
  "/icons/folder1/staking@3x.png",
  "/icons/folder1/stakingDapps@3x.png",
  "/icons/folder1/stakingError@3x.png",
  "/icons/folder1/stakingHelp@3x.png",
  "/icons/folder1/stakingHungUp@3x.png",
  "/icons/folder1/stakingLoadingWhite@3x.png",
  "/icons/folder1/stakingRightGrayArrow@3x.png",
  "/icons/folder1/stakingTxSuccess@3x.png",
  "/icons/folder1/stakingUnsubmit@3x.png",
  "/icons/folder1/star@3x.png",
  "/icons/folder1/starLight@3x.png",
  "/icons/folder1/succeed@3x.png",
  "/icons/folder1/swapApprove@3x.png",
  "/icons/folder1/swapOnly@3x.png",
  "/icons/folder1/tezosLogo@3x.png",
  "/icons/folder1/tokenPlaceholder@3x.png",
  "/icons/folder1/tokenlon-bottom-arrow@3x.png",
  "/icons/folder1/tokenlon-bottom-normal@3x.png",
  "/icons/folder1/tokenlon-entry@3x.png",
  "/icons/folder1/tokenlonMark@3x.png",
  "/icons/folder1/topUp@3x.png",
  "/icons/folder1/tronLogo@3x.png",
  "/icons/folder1/txAddLiquidity@3x.png",
  "/icons/folder1/txApprove@3x.png",
  "/icons/folder1/txCanceled@3x.png",
  "/icons/folder1/txClaim@3x.png",
  "/icons/folder1/txContract@3x.png",
  "/icons/folder1/txDeposit@3x.png",
  "/icons/folder1/txFail@3x.png",
  "/icons/folder1/txFailedNew@3x.png",
  "/icons/folder1/txFee@3x.png",
  "/icons/folder1/txFeeFail@3x.png",
  "/icons/folder1/txMint@3x.png",
  "/icons/folder1/txPending@3x.png",
  "/icons/folder1/txPendingBig@3x.png",
  "/icons/folder1/txPendingNew@3x.png",
  "/icons/folder1/txReceive@3x.png",
  "/icons/folder1/txRemoveLiquidity@3x.png",
  "/icons/folder1/txSend@3x.png",
  "/icons/folder1/txStake@3x.png",
  "/icons/folder1/txSuccessNew@3x.png",
  "/icons/folder1/txTrade@3x.png",
  "/icons/folder1/txUnStake@3x.png",
  "/icons/folder1/txUnsubmit@3x.png",
  "/icons/folder1/txUnsubmitNew@3x.png",
  "/icons/folder1/txWithdraw@3x.png",
  "/icons/folder1/txWrong@3x.png",
  "/icons/folder1/uncheckLighter@3x.png",
  "/icons/folder1/walletBch@3x.png",
  "/icons/folder1/walletBchNormal@3x.png",
  "/icons/folder1/walletBitcoin@3x.png",
  "/icons/folder1/walletBitcoinNormal@3x.png",
  "/icons/folder1/walletBlue@3x.png",
  "/icons/folder1/walletCosmos@3x.png",
  "/icons/folder1/walletCosmosNormal@3x.png",
  "/icons/folder1/walletCreateSuccess@3x.png",
  "/icons/folder1/walletDefault@3x.png",
  "/icons/folder1/walletDoge@3x.png",
  "/icons/folder1/walletEOS@3x.png",
  "/icons/folder1/walletEOSNormal@3x.png",
  "/icons/folder1/walletEthereum@3x.png",
  "/icons/folder1/walletEthereumNormal@3x.png",
  "/icons/folder1/walletFilecoin@3x.png",
  "/icons/folder1/walletFilecoinNormal@3x.png",
  "/icons/folder1/walletIcon@3x.png",
  "/icons/folder1/walletIdentity@3x.png",
  "/icons/folder1/walletIdentityNormal@3x.png",
  "/icons/folder1/walletImkeyNormal@3x.png",
  "/icons/folder1/walletKusama@3x.png",
  "/icons/folder1/walletKusamaNormal@3x.png",
  "/icons/folder1/walletLtc@3x.png",
  "/icons/folder1/walletLtcNormal@3x.png",
  "/icons/folder1/walletNervos@3x.png",
  "/icons/folder1/walletNervosNormal@3x.png",
  "/icons/folder1/walletPairImkey@3x.png",
  "/icons/folder1/walletPairImtoken@3x.png",
  "/icons/folder1/walletPairImtokenSample@3x.png",
  "/icons/folder1/walletPairKeystone@3x.png",
  "/icons/folder1/walletPairKeystoneSample@3x.png",
  "/icons/folder1/walletPairOther@3x.png",
  "/icons/folder1/walletPairOtherSample@3x.png",
  "/icons/folder1/walletPairQrbasedImport@3x.png",
  "/icons/folder1/walletPairQrbasedPresent@3x.png",
  "/icons/folder1/walletPairQrbasedScan@3x.png",
  "/icons/folder1/walletPolkadot@3x.png",
  "/icons/folder1/walletPolkadotNormal@3x.png",
  "/icons/folder1/walletTezos@3x.png",
  "/icons/folder1/walletTezosNormal@3x.png",
  "/icons/folder1/walletTon@3x.png",
  "/icons/folder1/walletTron@3x.png",
  "/icons/folder1/walletTronNormal@3x.png",
  "/icons/folder1/warn@3x.png",
  "/icons/folder1/warning@3x.png",
  "/icons/folder1/warningToken@3x.png",
  "/icons/folder1/watchScan@3x.png",
  "/icons/folder1/zksync@3x.png",
  "/icons/folder1/zksyncNetworkLogo@3x.png",
];

const imageList2 = [
  "/icons/folder2/20-1.png",
  "/icons/folder2/20.png",
  "/icons/folder2/32-1.png",
  "/icons/folder2/32-2.png",
  "/icons/folder2/32.png",
  "/icons/folder2/48-1.png",
  "/icons/folder2/48-2.png",
  "/icons/folder2/48.png",
  "/icons/folder2/Bottom Tab.png",
  "/icons/folder2/Brand and logo-1.png",
  "/icons/folder2/Brand and logo.png",
  "/icons/folder2/Check.png",
  "/icons/folder2/Deafult.png",
  "/icons/folder2/Deafultpage.png",
  "/icons/folder2/Device-1.png",
  "/icons/folder2/Device.png",
  "/icons/folder2/EVM.png",
  "/icons/folder2/Info.png",
  "/icons/folder2/Layer 1.png",
  "/icons/folder2/Layer2.png",
  "/icons/folder2/Line 515.png",
  "/icons/folder2/Line 516.png",
  "/icons/folder2/List.action.png",
  "/icons/folder2/Media.png",
  "/icons/folder2/Risk.png",
  "/icons/folder2/Setting.png",
  "/icons/folder2/Swicth.png",
  "/icons/folder2/Wallet-Type.png",
  "/icons/folder2/bg-ethstake.png",
  "/icons/folder2/bg-imkey.png",
  "/icons/folder2/bg-tokenlon.png",
  "/icons/folder2/big-1.png",
  "/icons/folder2/big-2.png",
  "/icons/folder2/big.png",
  "/icons/folder2/che-add.png",
  "/icons/folder2/che-arrow.png",
  "/icons/folder2/che-arrowdown.png",
  "/icons/folder2/che-arrowup.png",
  "/icons/folder2/che-check.png",
  "/icons/folder2/che-delete.png",
  "/icons/folder2/che-minus.png",
  "/icons/folder2/che-more.png",
  "/icons/folder2/che-radiobox.png",
  "/icons/folder2/che-select.png",
  "/icons/folder2/che-uncheck.png",
  "/icons/folder2/che-unselect.png",
  "/icons/folder2/dea-account.png",
  "/icons/folder2/dea-contract.png",
  "/icons/folder2/dea-dapp.png",
  "/icons/folder2/dea-image.png",
  "/icons/folder2/dea-token.png",
  "/icons/folder2/def-banip.png",
  "/icons/folder2/def-nodata.png",
  "/icons/folder2/def-noservice.png",
  "/icons/folder2/def-progress.png",
  "/icons/folder2/def-searchplaceholder.png",
  "/icons/folder2/dev-bluetooth.png",
  "/icons/folder2/dev-gps.png",
  "/icons/folder2/dev-qrbased.png",
  "/icons/folder2/dev-scan.png",
  "/icons/folder2/dev-sign.png",
  "/icons/folder2/dev-wallet.png",
  "/icons/folder2/fun-activity.png",
  "/icons/folder2/fun-addliquidity.png",
  "/icons/folder2/fun-bandwidth.png",
  "/icons/folder2/fun-bridge.png",
  "/icons/folder2/fun-burn.png",
  "/icons/folder2/fun-buy.png",
  "/icons/folder2/fun-buytoken.png",
  "/icons/folder2/fun-card.png",
  "/icons/folder2/fun-claim.png",
  "/icons/folder2/fun-dapps.png",
  "/icons/folder2/fun-deposit.png",
  "/icons/folder2/fun-earn.png",
  "/icons/folder2/fun-lend.png",
  "/icons/folder2/fun-mint.png",
  "/icons/folder2/fun-offlinesign.png",
  "/icons/folder2/fun-receive.png",
  "/icons/folder2/fun-rent.png",
  "/icons/folder2/fun-revoke.png",
  "/icons/folder2/fun-send.png",
  "/icons/folder2/fun-speedup.png",
  "/icons/folder2/fun-stake-1.png",
  "/icons/folder2/fun-stake.png",
  "/icons/folder2/fun-testcoins.png",
  "/icons/folder2/fun-token.png",
  "/icons/folder2/fun-trade.png",
  "/icons/folder2/fun-trx.png",
  "/icons/folder2/fun-vote.png",
  "/icons/folder2/fun-withdrawal.png",
  "/icons/folder2/fun-wrap.png",
  "/icons/folder2/info-green.png",
  "/icons/folder2/info-red.png",
  "/icons/folder2/info-revoke.png",
  "/icons/folder2/info-risk.png",
  "/icons/folder2/info-riskred.png",
  "/icons/folder2/info-shield.png",
  "/icons/folder2/info-tipblue.png",
  "/icons/folder2/info-tips.png",
  "/icons/folder2/info-warning.png",
  "/icons/folder2/info-warningorange.png",
  "/icons/folder2/large-1.png",
  "/icons/folder2/large-2.png",
  "/icons/folder2/large.png",
  "/icons/folder2/lis-sort.png",
  "/icons/folder2/list-add.png",
  "/icons/folder2/list-arrow.png",
  "/icons/folder2/list-arrowdown.png",
  "/icons/folder2/list-arrowout.png",
  "/icons/folder2/list-arrowup.png",
  "/icons/folder2/list-changeamount.png",
  "/icons/folder2/list-chart.png",
  "/icons/folder2/list-copy.png",
  "/icons/folder2/list-desktop.png",
  "/icons/folder2/list-drag.png",
  "/icons/folder2/list-edit.png",
  "/icons/folder2/list-exchange.png",
  "/icons/folder2/list-refresh.png",
  "/icons/folder2/list-smartphone.png",
  "/icons/folder2/list-trade.png",
  "/icons/folder2/list-tradeto.png",
  "/icons/folder2/loading.png",
  "/icons/folder2/logo-bianceapp.png",
  "/icons/folder2/logo-coinbaseapp.png",
  "/icons/folder2/logo-discordapp.png",
  "/icons/folder2/logo-facebook.png",
  "/icons/folder2/logo-github.png",
  "/icons/folder2/logo-githubapp.png",
  "/icons/folder2/logo-imKeyapp.png",
  "/icons/folder2/logo-imToken.png",
  "/icons/folder2/logo-imTokenapp.png",
  "/icons/folder2/logo-keystoneapp.png",
  "/icons/folder2/logo-medium.png",
  "/icons/folder2/logo-mediumapp.png",
  "/icons/folder2/logo-okxapp.png",
  "/icons/folder2/logo-tokenfans.png",
  "/icons/folder2/logo-walletconnect.png",
  "/icons/folder2/logo-x.png",
  "/icons/folder2/logo-xapp.png",
  "/icons/folder2/med-announce.png",
  "/icons/folder2/med-boxbottomleft.png",
  "/icons/folder2/med-boxbottomright.png",
  "/icons/folder2/med-boxleft.png",
  "/icons/folder2/med-boxright.png",
  "/icons/folder2/med-customer.png",
  "/icons/folder2/med-play.png",
  "/icons/folder2/native token.png",
  "/icons/folder2/nav-back.png",
  "/icons/folder2/nav-browser.png",
  "/icons/folder2/nav-calendar.png",
  "/icons/folder2/nav-deleteall.png",
  "/icons/folder2/nav-detail.png",
  "/icons/folder2/nav-filter.png",
  "/icons/folder2/nav-help.png",
  "/icons/folder2/nav-limitorder.png",
  "/icons/folder2/nav-more.png",
  "/icons/folder2/nav-notification.png",
  "/icons/folder2/nav-offline.png",
  "/icons/folder2/nav-scan.png",
  "/icons/folder2/nav-search.png",
  "/icons/folder2/nav-share.png",
  "/icons/folder2/nav-slippage.png",
  "/icons/folder2/nav-switchaccount.png",
  "/icons/folder2/nav-switchwallet.png",
  "/icons/folder2/nav-useradd.png",
  "/icons/folder2/nav-usercode.png",
  "/icons/folder2/net-abstract.png",
  "/icons/folder2/net-arbitrum.png",
  "/icons/folder2/net-arbitrumnova.png",
  "/icons/folder2/net-aurora.png",
  "/icons/folder2/net-avalanche.png",
  "/icons/folder2/net-base.png",
  "/icons/folder2/net-bearchain.png",
  "/icons/folder2/net-bitcoin.png",
  "/icons/folder2/net-bitcoincash.png",
  "/icons/folder2/net-bitlayer.png",
  "/icons/folder2/net-blast.png",
  "/icons/folder2/net-bnbsmartchain.png",
  "/icons/folder2/net-celo.png",
  "/icons/folder2/net-conflux.png",
  "/icons/folder2/net-cosmos.png",
  "/icons/folder2/net-custom.png",
  "/icons/folder2/net-dogechain.png",
  "/icons/folder2/net-ethererum.png",
  "/icons/folder2/net-fantom.png",
  "/icons/folder2/net-filcoin.png",
  "/icons/folder2/net-gnosis.png",
  "/icons/folder2/net-harmony.png",
  "/icons/folder2/net-hyperwvm.png",
  "/icons/folder2/net-kaia.png",
  "/icons/folder2/net-kusama.png",
  "/icons/folder2/net-linea.png",
  "/icons/folder2/net-litecoin.png",
  "/icons/folder2/net-manta.png",
  "/icons/folder2/net-mantle.png",
  "/icons/folder2/net-matic.png",
  "/icons/folder2/net-merlin.png",
  "/icons/folder2/net-metis.png",
  "/icons/folder2/net-mint.png",
  "/icons/folder2/net-nervos.png",
  "/icons/folder2/net-okxchain.png",
  "/icons/folder2/net-openbnb.png",
  "/icons/folder2/net-platon.png",
  "/icons/folder2/net-polkadot.png",
  "/icons/folder2/net-ptimism.png",
  "/icons/folder2/net-scroll.png",
  "/icons/folder2/net-smartbch.png",
  "/icons/folder2/net-smosis.png",
  "/icons/folder2/net-sonic.png",
  "/icons/folder2/net-taiko.png",
  "/icons/folder2/net-tezos.png",
  "/icons/folder2/net-ton.png",
  "/icons/folder2/net-tron.png",
  "/icons/folder2/net-unichain.png",
  "/icons/folder2/net-vaulta.png",
  "/icons/folder2/net-vizing.png",
  "/icons/folder2/net-xlayer.png",
  "/icons/folder2/net-zkevm.png",
  "/icons/folder2/net-zklinknova.png",
  "/icons/folder2/net-zksyncera.png",
  "/icons/folder2/re-faceid.png",
  "/icons/folder2/re-noscreen.png",
  "/icons/folder2/re-shield.png",
  "/icons/folder2/re-star.png",
  "/icons/folder2/re-touchid.png",
  "/icons/folder2/re-update.png",
  "/icons/folder2/regular-1.png",
  "/icons/folder2/regular.png",
  "/icons/folder2/set-about.png",
  "/icons/folder2/set-addressbook.png",
  "/icons/folder2/set-elpscout.png",
  "/icons/folder2/set-imkeyhelp.png",
  "/icons/folder2/set-networks.png",
  "/icons/folder2/set-order.png",
  "/icons/folder2/set-q&a.png",
  "/icons/folder2/set-setting.png",
  "/icons/folder2/set-support.png",
  "/icons/folder2/set-terms.png",
  "/icons/folder2/set-wallet.png",
  "/icons/folder2/swi-flash.png",
  "/icons/folder2/swi-flashoff.png",
  "/icons/folder2/swi-light.png",
  "/icons/folder2/swi-locked.png",
  "/icons/folder2/swi-night.png",
  "/icons/folder2/swi-off.png",
  "/icons/folder2/swi-save.png",
  "/icons/folder2/swi-show.png",
  "/icons/folder2/swi-unlock.png",
  "/icons/folder2/swi-unsave.png",
  "/icons/folder2/swi-useful.png",
  "/icons/folder2/swi-useless.png",
  "/icons/folder2/tab-discover.png",
  "/icons/folder2/tab-market.png",
  "/icons/folder2/tab-profile.png",
  "/icons/folder2/tab-wallet.png",
  "/icons/folder2/token-btc.png",
  "/icons/folder2/token-bth.png",
  "/icons/folder2/token-ckb.png",
  "/icons/folder2/token-doge.png",
  "/icons/folder2/token-dot.png",
  "/icons/folder2/token-eos.png",
  "/icons/folder2/token-eth.png",
  "/icons/folder2/token-fil.png",
  "/icons/folder2/token-ksm.png",
  "/icons/folder2/token-lon.png",
  "/icons/folder2/token-ltc.png",
  "/icons/folder2/token-trx.png",
  "/icons/folder2/token-xtz.png",
  "/icons/folder2/tx-addliquidity.png",
  "/icons/folder2/tx-approve.png",
  "/icons/folder2/tx-contracts.png",
  "/icons/folder2/tx-createcontracts.png",
  "/icons/folder2/tx-deposit.png",
  "/icons/folder2/tx-fail.png",
  "/icons/folder2/tx-gasfeefail.png",
  "/icons/folder2/tx-gasfeepay.png",
  "/icons/folder2/tx-gasfeereturn.png",
  "/icons/folder2/tx-incancel.png",
  "/icons/folder2/tx-moveliquidity.png",
  "/icons/folder2/tx-receive.png",
  "/icons/folder2/tx-rrade.png",
  "/icons/folder2/tx-send.png",
  "/icons/folder2/tx-sending.png",
  "/icons/folder2/tx-stake.png",
  "/icons/folder2/tx-success.png",
  "/icons/folder2/tx-timeout.png",
  "/icons/folder2/tx-unstake.png",
  "/icons/folder2/tx-withdraw.png",
  "/icons/folder2/wal-addpair.png",
  "/icons/folder2/wal-connecttype.png",
  "/icons/folder2/wal-create.png",
  "/icons/folder2/wal-imkey.png",
  "/icons/folder2/wal-import.png",
  "/icons/folder2/wal-keystroe.png",
  "/icons/folder2/wal-keytype.png",
  "/icons/folder2/wal-mnemonic.png",
  "/icons/folder2/wal-privatekey.png",
  "/icons/folder2/资产-1.png",
  "/icons/folder2/资产-2.png",
  "/icons/folder2/资产-3.png",
  "/icons/folder2/资产-4.png",
  "/icons/folder2/资产-5.png",
  "/icons/folder2/资产-6.png",
  "/icons/folder2/资产-7.png",
  "/icons/folder2/资产-8.png",
  "/icons/folder2/资产-9.png",
  "/icons/folder2/资产.png",
  "/icons/folder2/应用链.png",
  "/icons/folder2/自定义.png",
];

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [matchedIcons, setMatchedIcons] = useState<{ [key: string]: string[] }>(
    {}
  );
  const [searchTerm, setSearchTerm] = useState<string>("");

  // 根据搜索词过滤图片
  const filteredImages = searchTerm
    ? imageList.filter(
        (imagePath) =>
          imagePath &&
          imagePath
            .split("/")
            .pop()
            ?.replace("@3x.png", "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
      )
    : imageList;

  // 当前显示的图片（考虑搜索结果）
  const currentImage = filteredImages[currentImageIndex] || filteredImages[0];
  const currentImageIndexInFiltered = filteredImages.indexOf(
    currentImage || ""
  );

  // 当搜索结果变化时，确保当前索引不超出范围
  useEffect(() => {
    if (
      filteredImages.length > 0 &&
      currentImageIndex >= filteredImages.length
    ) {
      setCurrentImageIndex(0);
    }
  }, [filteredImages.length, currentImageIndex]);

  const nextImage = () => {
    if (filteredImages.length === 0) return;
    setCurrentImageIndex((prev: number) => {
      const nextIndex = (prev + 1) % filteredImages.length;
      return nextIndex;
    });
  };

  const prevImage = () => {
    if (filteredImages.length === 0) return;
    setCurrentImageIndex((prev: number) => {
      const prevIndex = prev === 0 ? filteredImages.length - 1 : prev - 1;
      return prevIndex;
    });
  };

  // 添加键盘导航功能
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          prevImage();
          break;
        case "ArrowRight":
          event.preventDefault();
          nextImage();
          break;
        case " ":
          event.preventDefault();
          nextImage();
          break;
      }
    };

    // 添加键盘事件监听器
    window.addEventListener("keydown", handleKeyDown);

    // 清理函数
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []); // 空依赖数组，只在组件挂载时添加一次监听器

  // 处理右侧图标点击，记录匹配关系
  const handleIconClick = (rightIconPath: string) => {
    // 使用当前显示的图片（考虑搜索结果）
    const leftIconPath = filteredImages[currentImageIndex];
    if (!leftIconPath || !rightIconPath) return;

    const leftIconName =
      leftIconPath?.split("/").pop()?.replace("@3x.png", "") || "";
    const rightIconName =
      rightIconPath?.split("/").pop()?.replace(".png", "") || "";

    setMatchedIcons((prev: { [key: string]: string[] }) => {
      const newMatched = { ...prev };
      if (!newMatched[leftIconPath]) {
        newMatched[leftIconPath] = [];
      }

      // 如果已经匹配过，则移除；否则添加
      if (newMatched[leftIconPath].includes(rightIconPath)) {
        newMatched[leftIconPath] = newMatched[leftIconPath].filter(
          (path: string) => path !== rightIconPath
        );
        // 如果没有匹配的图标了，删除整个条目
        if (newMatched[leftIconPath].length === 0) {
          delete newMatched[leftIconPath];
        }
      } else {
        newMatched[leftIconPath] = [...newMatched[leftIconPath], rightIconPath];
      }

      return newMatched;
    });
  };

  // 检查图标是否已匹配
  const isIconMatched = (rightIconPath: string) => {
    // 使用当前显示的图片（考虑搜索结果）
    const leftIconPath = filteredImages[currentImageIndex];
    if (!leftIconPath || !rightIconPath) return false;
    return matchedIcons[leftIconPath]?.includes(rightIconPath) || false;
  };

  // 取消特定图标对的匹配关系
  const removeIconMatch = (leftIconPath: string, rightIconPath: string) => {
    setMatchedIcons((prev: { [key: string]: string[] }) => {
      const newMatched = { ...prev };
      if (newMatched[leftIconPath]) {
        // 从匹配列表中移除右侧图标
        newMatched[leftIconPath] = newMatched[leftIconPath].filter(
          (path: string) => path !== rightIconPath
        );
        // 如果没有匹配的图标了，删除整个条目
        if (newMatched[leftIconPath].length === 0) {
          delete newMatched[leftIconPath];
        }
      }
      return newMatched;
    });
  };

  // 导出匹配信息
  const exportMatchedIcons = () => {
    const matchedIconsJSON = JSON.stringify(matchedIcons, null, 2);
    const blob = new Blob([matchedIconsJSON], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "matched_icons.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col p-8">
      {/* 页面标题 */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
          图标预览器
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          浏览和预览图标库中的图片
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          使用左右箭头键或空格键导航，或点击按钮
        </p>

        {/* 导入导出按钮组 */}
        <div className="mt-6 flex items-center justify-center gap-4">
          {/* 导入按钮 */}
          <div className="relative">
            <input
              type="file"
              accept=".json"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    try {
                      const content = event.target?.result as string;
                      const importedData = JSON.parse(content);

                      // 验证导入数据的格式
                      if (
                        typeof importedData === "object" &&
                        importedData !== null
                      ) {
                        setMatchedIcons(importedData);
                        // 重置当前图片索引
                        setCurrentImageIndex(0);
                        // 清空搜索词
                        setSearchTerm("");
                      } else {
                        alert("导入的文件格式不正确，请选择有效的JSON文件");
                      }
                    } catch (error) {
                      alert("导入失败：文件格式错误或文件损坏");
                    }
                  };
                  reader.readAsText(file);
                }
                // 清空input值，允许重复选择同一文件
                e.target.value = "";
              }}
              className="hidden"
              id="import-file-input"
            />
            <button
              onClick={() =>
                document.getElementById("import-file-input")?.click()
              }
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center gap-2 shadow-lg hover:shadow-xl"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
              导入匹配信息
            </button>
          </div>

          {/* 导出按钮 */}
          <button
            onClick={exportMatchedIcons}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors flex items-center gap-2 shadow-lg hover:shadow-xl"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            导出匹配信息
            <span className="ml-2 px-2 py-1 bg-green-600 rounded-full text-xs">
              {Object.values(matchedIcons).flat().length}
            </span>
          </button>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
          导入JSON文件可恢复之前的匹配状态，导出可保存当前匹配信息
        </p>
      </div>

      {/* 主要内容区域 - 左右分栏布局 */}
      <div className="flex-1 flex gap-8">
        {/* 左侧：图片预览器 */}
        <div className="w-1/2">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 h-full">
            <div className="relative h-full flex flex-col">
              {/* 搜索框 */}
              <div className="mb-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="搜索图标文件名..."
                    className="w-full px-4 py-2 pl-10 pr-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg
                      className="h-5 w-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  {searchTerm && (
                    <button
                      onClick={() => {
                        setSearchTerm("");
                        setCurrentImageIndex(0);
                      }}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      <svg
                        className="h-5 w-5 text-gray-400 hover:text-gray-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  )}
                </div>
                {searchTerm && (
                  <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    搜索结果: {filteredImages.length} 个图标
                  </div>
                )}
              </div>

              {/* 导航按钮 - 移到图片上方 */}
              <div className="flex justify-center items-center gap-4 mb-4">
                <button
                  onClick={prevImage}
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center gap-2"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                  上一张
                </button>

                <button
                  onClick={nextImage}
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center gap-2"
                >
                  下一张
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>

              {/* 缩略图指示器 - 移到图片上方 */}
              <div className="flex justify-center gap-2 mb-4">
                {filteredImages.slice(0, 20).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentImageIndex
                        ? "bg-blue-500"
                        : "bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"
                    }`}
                  />
                ))}
                {filteredImages.length > 20 && (
                  <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                    +{filteredImages.length - 20}
                  </span>
                )}
              </div>

              {/* 图片显示区域 */}
              <div className="flex-1 flex justify-center items-center bg-gray-100 dark:bg-gray-700 rounded-lg mb-4">
                {filteredImages.length > 0 ? (
                  <Image
                    src={filteredImages[currentImageIndex]}
                    alt={`图标 ${currentImageIndex + 1}`}
                    width={300}
                    height={300}
                    className="object-contain max-h-full max-w-full"
                    priority
                  />
                ) : (
                  <div className="text-center text-gray-500 dark:text-gray-400">
                    <svg
                      className="mx-auto h-12 w-12 mb-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                    <p>未找到匹配的图标</p>
                    <p className="text-sm">尝试使用不同的搜索词</p>
                  </div>
                )}
              </div>

              {/* 图片信息 */}
              <div className="text-center mb-4">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {filteredImages.length > 0
                    ? `${currentImageIndex + 1} / ${filteredImages.length}`
                    : "0 / 0"}
                </p>
                <p className="text-lg font-medium text-gray-800 dark:text-white mt-2">
                  {filteredImages.length > 0 &&
                  filteredImages[currentImageIndex]
                    ? filteredImages[currentImageIndex]
                        ?.split("/")
                        .pop()
                        ?.replace("@3x.png", "") || ""
                    : "无结果"}
                </p>
              </div>

              {/* 匹配状态显示 */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 text-center">
                  已匹配的图标
                </h4>
                {filteredImages.length > 0 &&
                filteredImages[currentImageIndex] &&
                matchedIcons[filteredImages[currentImageIndex]] &&
                matchedIcons[filteredImages[currentImageIndex]].length > 0 ? (
                  <div className="flex flex-wrap gap-2 justify-center">
                    {matchedIcons[filteredImages[currentImageIndex]].map(
                      (matchedPath, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 bg-green-100 dark:bg-green-800 px-3 py-2 rounded-lg"
                        >
                          <Image
                            src={matchedPath}
                            alt="已匹配"
                            width={32}
                            height={32}
                            className="object-contain"
                          />
                          <span className="text-sm text-green-700 dark:text-green-300 font-medium">
                            {matchedPath
                              ?.split("/")
                              .pop()
                              ?.replace(".png", "") || ""}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                    {filteredImages.length > 0 &&
                    filteredImages[currentImageIndex]
                      ? "暂无匹配的图标"
                      : "搜索无结果"}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 右侧：图标网格容器 */}
        <div className="w-1/2">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 h-full">
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">
                图标网格 (Folder2)
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                显示 folder2 中的图标集合
              </p>
              {filteredImages.length > 0 && (
                <div className="mb-2 p-2 bg-blue-50 dark:bg-blue-900 rounded-lg border border-blue-200 dark:border-blue-700">
                  <p className="text-xs text-blue-700 dark:text-blue-300 font-medium">
                    当前匹配目标:{" "}
                    {filteredImages[currentImageIndex]
                      ? filteredImages[currentImageIndex]
                          ?.split("/")
                          .pop()
                          ?.replace("@3x.png", "") || ""
                      : "无"}
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-400">
                    点击右侧图标可添加到匹配关系
                  </p>
                </div>
              )}
              <div className="text-xs text-gray-600 dark:text-gray-400">
                已匹配: {Object.values(matchedIcons).flat().length} 个图标
              </div>
            </div>

            {/* 图标网格容器 */}
            <div className="grid grid-cols-20 gap-2 overflow-y-auto max-h-[calc(100%-120px)]">
              {imageList2.map((imagePath, index) => (
                <div
                  key={index}
                  onClick={() => handleIconClick(imagePath)}
                  className={`group relative rounded-lg p-1 transition-all duration-200 cursor-pointer ${
                    isIconMatched(imagePath)
                      ? "bg-green-100 dark:bg-green-800 border-2 border-green-500"
                      : "bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600"
                  }`}
                >
                  <div className="aspect-square flex items-center justify-center">
                    <Image
                      src={imagePath}
                      alt={`图标 ${index + 1}`}
                      width={24}
                      height={24}
                      className={`object-contain w-full h-full transition-transform duration-200 ${
                        isIconMatched(imagePath)
                          ? "scale-110"
                          : "group-hover:scale-110"
                      }`}
                    />
                  </div>
                  <div className="mt-1 text-center">
                    <p
                      className={`text-xs truncate ${
                        isIconMatched(imagePath)
                          ? "text-green-700 dark:text-green-300 font-medium"
                          : "text-gray-600 dark:text-gray-300"
                      }`}
                    >
                      {imagePath?.split("/").pop()?.replace(".png", "") || ""}
                    </p>
                  </div>
                  {/* 匹配状态指示器 */}
                  {isIconMatched(imagePath) && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 页面下方：Folder1 图标网格展示 */}
      <div className="mt-12">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              Folder1 图标库
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              展示 folder1 中的 PNG 图标{" "}
              {searchTerm
                ? `(搜索结果: ${filteredImages.length} 个)`
                : `(总计: ${imageList.length} 个)`}
            </p>
            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span>总计: {imageList.length} 个图标</span>
              <span>当前显示: {filteredImages.length} 个图标</span>
              <span>
                已匹配: {Object.values(matchedIcons).flat().length} 个图标
              </span>
            </div>
          </div>

          {/* Folder1 图标网格 */}
          <div className="grid grid-cols-8 md:grid-cols-12 lg:grid-cols-16 xl:grid-cols-20 gap-3 max-h-[1200px] overflow-y-auto p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            {filteredImages
              .filter(
                (imagePath) =>
                  !matchedIcons[imagePath] ||
                  matchedIcons[imagePath].length === 0
              )
              .map((imagePath, index) => {
                const isCurrentImage = imagePath === currentImage;

                return (
                  <div
                    key={index}
                    onClick={() =>
                      setCurrentImageIndex(filteredImages.indexOf(imagePath))
                    }
                    className={`group relative rounded-lg p-2 transition-all duration-200 cursor-pointer border ${
                      isCurrentImage
                        ? "bg-blue-50 dark:bg-blue-900 border-blue-400 dark:border-blue-500 ring-2 ring-blue-300 dark:ring-blue-600"
                        : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
                    }`}
                    title={
                      imagePath?.split("/").pop()?.replace("@3x.png", "") || ""
                    }
                  >
                    <div className="aspect-square flex items-center justify-center mb-2">
                      <Image
                        src={imagePath}
                        alt={`图标 ${index + 1}`}
                        width={32}
                        height={32}
                        className={`object-contain w-full h-full transition-transform duration-200 ${
                          isCurrentImage ? "scale-125" : "group-hover:scale-110"
                        }`}
                      />
                    </div>
                    <div className="text-center">
                      <p
                        className={`text-xs truncate ${
                          isCurrentImage
                            ? "text-blue-700 dark:text-blue-300 font-semibold"
                            : "text-gray-600 dark:text-gray-300"
                        }`}
                      >
                        {imagePath?.split("/").pop()?.replace("@3x.png", "") ||
                          ""}
                      </p>
                    </div>

                    {/* 当前图标指示器 */}
                    {isCurrentImage && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                        <svg
                          className="w-3 h-3 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        </div>

        {/* 已匹配图标展示区域 */}
        {Object.keys(matchedIcons).length > 0 && (
          <div className="bg-green-50 dark:bg-green-900 rounded-lg shadow-lg p-6 mb-8 border border-green-200 dark:border-green-700">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-green-800 dark:text-green-200 mb-2 flex items-center gap-3">
                <svg
                  className="w-6 h-6"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                已匹配的图标
                <span className="ml-2 px-3 py-1 bg-green-500 text-white text-sm rounded-full">
                  {Object.values(matchedIcons).flat().length} 个
                </span>
              </h3>
              <p className="text-green-700 dark:text-green-300 mb-4">
                显示所有已建立匹配关系的图标对
              </p>
            </div>

            {/* 已匹配图标列表 - 按右侧图标分类，按行排列 */}
            <div className="space-y-2">
              {(() => {
                // 重新组织数据结构，按右侧图标分组
                const groupedByRightIcon: { [key: string]: string[] } = {};

                Object.entries(matchedIcons).forEach(
                  ([leftIconPath, rightIconPaths]) => {
                    rightIconPaths.forEach((rightIconPath) => {
                      if (!groupedByRightIcon[rightIconPath]) {
                        groupedByRightIcon[rightIconPath] = [];
                      }
                      groupedByRightIcon[rightIconPath].push(leftIconPath);
                    });
                  }
                );

                // 按匹配数量排序：数量多的排在前面
                const sortedEntries = Object.entries(groupedByRightIcon).sort(
                  ([, leftIconPathsA], [, leftIconPathsB]) => {
                    return leftIconPathsB.length - leftIconPathsA.length;
                  }
                );

                return sortedEntries.map(([rightIconPath, leftIconPaths]) => (
                  <div
                    key={rightIconPath}
                    className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-green-200 dark:border-green-600 shadow-sm"
                  >
                    <div className="flex gap-4">
                      {/* 左侧：Folder2图标 */}
                      <div className="flex-shrink-0 w-[150px]">
                        <div className="text-center">
                          <Image
                            src={rightIconPath}
                            alt="Folder2图标"
                            width={32}
                            height={32}
                            className="object-contain mb-2"
                          />
                          <p className="text-sm font-medium text-gray-800 dark:text-white">
                            {rightIconPath
                              ?.split("/")
                              .pop()
                              ?.replace(".png", "") || ""}
                          </p>
                          <p className="text-xs text-green-600 dark:text-green-400 font-medium">
                            匹配 {leftIconPaths.length} 个
                          </p>
                        </div>
                      </div>

                      {/* 右侧：Folder1图标列表 */}
                      <div className="flex-1">
                        <div className="flex flex-wrap gap-1">
                          {leftIconPaths.map((leftIconPath, index) => (
                            <div
                              key={index}
                              className="relative group w-20 h-24 flex-shrink-0"
                            >
                              <div className="bg-gray-50 dark:bg-gray-700 rounded hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors w-full h-full flex flex-col items-center justify-center p-2">
                                <div className="flex-shrink-0 mb-2">
                                  <Image
                                    src={leftIconPath}
                                    alt="Folder1图标"
                                    width={48}
                                    height={48}
                                    className="object-contain"
                                  />
                                </div>
                                <div className="text-center w-full">
                                  <p className="text-xs text-gray-700 dark:text-gray-300 truncate font-medium leading-tight">
                                    {leftIconPath
                                      ?.split("/")
                                      .pop()
                                      ?.replace("@3x.png", "") || ""}
                                  </p>
                                </div>
                              </div>
                              {/* 删除匹配按钮 */}
                              <button
                                onClick={() =>
                                  removeIconMatch(leftIconPath, rightIconPath)
                                }
                                className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors shadow-lg"
                                title="取消匹配"
                              >
                                <svg
                                  className="w-3 h-3"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path
                                    fillRule="evenodd"
                                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                    clipRule="evenodd"
                                  />
                                </svg>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ));
              })()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
