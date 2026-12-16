# PayDose screen checklist

We build one screen at a time, in this order. A screen is marked **Implemented** only after it has been tested and confirmed on the iPhone. Then we start the next one.

The Figma file has 157 designs, most of them in light and dark. Many are states of the same screen, such as an error or a popup, so they come to **103 screens to build**. Each design number links to its light version in Figma. Light and dark are built together where a dark design exists.

**Status:** `Not started` → `Testing` → `Implemented`

**Progress:** 16 of 103 implemented

## Stages

| Stage | Screens |
|---|---|
| 1. Onboarding | 1–5 |
| 2. Create account | 6–12 |
| 3. Log in and recovery | 13–16 |
| 4. Identity check | 17–22 |
| 5. The tabs before a plan | 23–25 |
| 6. Add money | 26–32 |
| 7. Create a transport plan | 33–44 |
| 8. Active plan, home and wallet | 45–52 |
| 9. Withdraw and bank accounts | 53–71 |
| 10. Top-up and finished plans | 72–74 |
| 11. Activity and summary | 75–81 |
| 12. Notifications | 82–83 |
| 13. Profile and preferences | 84–90 |
| 14. Security | 91–93 |
| 15. Help, legal and log out | 94–103 |

## 1. Onboarding

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 1 | Splash | [01.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=83-1358), [01.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=83-1366), [01.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=83-1374) | One animated screen, about 1.9 seconds | Implemented |
| 2 | Welcome: Fare Sorted | [01.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=28-216) | 3D artwork | Implemented |
| 3 | Fare First | [01.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-314) | 3D artwork, Skip, progress bar | Implemented |
| 4 | Dose by Dose | [01.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-350) | 3D artwork | Implemented |
| 5 | Move Easy | [01.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-412) | 3D artwork, leads to Create account | Implemented |

## 2. Create account

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 6 | Phone number | [02.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-450) | First form: text field and keyboard handling | Implemented |
| 7 | Phone code | [02.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-482), [02.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-830) | Includes the wrong-code state | Implemented |
| 8 | Your details | [02.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-523) |  | Implemented |
| 9 | Email code | [02.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-562) | Six boxes like Phone code, with Resend countdown | Implemented |
| 10 | Create password | [02.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-593) | Show/hide password | Implemented |
| 11 | Create PIN | [02.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-631), [02.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-662) | New PIN and Confirm PIN on one page, easy PINs refused | Implemented |
| 12 | Account created | [02.09](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-693) | Shows the first name. Sign-up pages close, so there is no going back | Implemented |

## 3. Log in and recovery

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 13 | Log in | [03.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-712) | Email or phone, with a wrong-details error | Implemented |
| 14 | Forgot password | [03.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-740) | Filled in with what was typed on Log in | Implemented |
| 15 | Reset code | [03.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-763) | Six boxes like Phone code, with Resend countdown | Implemented |
| 16 | Reset password | [03.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-786), [03.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-813) | Includes the "Password updated" popup, on top of this page | Implemented |

## 4. Identity check

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 17 | Verify your identity | [06.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1303) | Must be done before Home. "Log out" replaces "Not now" | Testing |
| 18 | Enter your NIN | No design | Replaces the partner page (06.02). Simulated, no real NIN is checked | Not started |
| 19 | Checking your identity | [06.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1367), [06.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1407) | Includes the "Identity verified" popup | Not started |
| 20 | Identity problem | [06.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1387) |  | Not started |
| 21 | Setting up deposit account | [06.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1426) |  | Not started |
| 22 | Deposit account not ready | [06.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1446) |  | Not started |

## 5. The tabs before a plan

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 23 | Home, no plan yet | [05.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1203) | Five-tab bar and dark mode. The orange card will change to "Add money" | Testing |
| 24 | How PayDose works | [05.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1248) | In the Plans tab, without the verify button | Not started |
| 25 | Activity, empty | [05.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=89-2104), [17.09](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1257) | Same design appears twice in Figma | Not started |

## 6. Add money

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 26 | Wallet, verified and empty | [07.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1567) |  | Not started |
| 27 | Add money | [07.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1466) |  | Not started |
| 28 | Copy account details | [07.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1515) |  | Not started |
| 29 | Share account details | [07.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1541) |  | Not started |
| 30 | Deposit pending | [07.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1601), [07.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1641) | Includes the "Money received" popup | Not started |
| 31 | Deposit delayed | [07.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1621) |  | Not started |
| 32 | Wallet, first deposit | [07.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1660) |  | Not started |

## 7. Create a transport plan

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 33 | Plan introduction | [08.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-473) |  | Not started |
| 34 | Name your plan | [08.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-523) |  | Not started |
| 35 | Daily fare | [08.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-554) | Morning + evening = daily fare | Not started |
| 36 | Travel days | [08.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-593) |  | Not started |
| 37 | Dates and payday | [08.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-638) | Counts the travel days | Not started |
| 38 | Release time | [08.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-676) |  | Not started |
| 39 | Unused fare choice | [09.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-710), [09.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-751) | Keep or return | Not started |
| 40 | Review plan | [09.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-792), [09.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-829) | Popup | Not started |
| 41 | Protection rules | [10.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-866), [10.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-894) |  | Not started |
| 42 | Save fare for plan | [10.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-922), [10.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-960) |  | Not started |
| 43 | Not enough money | [10.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-998), [10.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1025) |  | Not started |
| 44 | Confirm plan with PIN | [10.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1052), [10.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1078), [10.09](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1104), [10.10](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1125) | Includes the "Plan started" popup | Not started |

## 8. Active plan, home and wallet

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 45 | New active plan | [11.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1146), [11.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1175) |  | Not started |
| 46 | Home | [04.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=28-262), [04.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=86-1621) | Includes hidden balances | Not started |
| 47 | Wallet | [04.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=28-386) |  | Not started |
| 48 | Your plans | [11.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-382) |  | Not started |
| 49 | Plan details | [11.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1204) |  | Not started |
| 50 | Travel calendar | [11.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1301) |  | Not started |
| 51 | Today's fare | [11.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1373) |  | Not started |
| 52 | Saved fare rules | [11.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1403) |  | Not started |

## 9. Withdraw and bank accounts

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 53 | Withdrawal amount | [13.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-558) | Custom number pad | Not started |
| 54 | Available balance explained | [13.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-618) |  | Not started |
| 55 | Not enough available money | [13.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-649) |  | Not started |
| 56 | Choose bank | [13.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-693) |  | Not started |
| 57 | No bank account | [13.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-752) |  | Not started |
| 58 | Find your bank | [14.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-774) |  | Not started |
| 59 | Account number | [14.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-845) |  | Not started |
| 60 | Checking your bank | [14.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-875), [14.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-901), [14.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-950) | Includes the confirm and saved popups | Not started |
| 61 | Bank name mismatch | [14.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-927) |  | Not started |
| 62 | Review withdrawal | [15.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1077) | Popup | Not started |
| 63 | Withdrawal PIN | [15.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1117), [15.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1149) | Includes the wrong-PIN state | Not started |
| 64 | Sending your fare | [15.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1172), [15.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1196) | Includes the success popup | Not started |
| 65 | Transfer pending | [15.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1219), [15.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1243), [15.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1267) | Includes the failed and returned popups | Not started |
| 66 | Wallet after withdrawal | [15.09](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1290) |  | Not started |
| 67 | Withdrawal receipt | [16.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1325), [16.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1361), [16.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1397), [16.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1433) | One screen, four statuses | Not started |
| 68 | Share receipt | [16.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1469) |  | Not started |
| 69 | Bank accounts | [14.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-981) |  | Not started |
| 70 | Bank account details | [14.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1022) |  | Not started |
| 71 | Remove bank account | [14.09](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1054) |  | Not started |

## 10. Top-up and finished plans

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 72 | Top up plan | [12.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1429), [12.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1455) | Includes the review popup | Not started |
| 73 | Top-up PIN | [12.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1481), [12.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1504) | Includes the success popup | Not started |
| 74 | Plan history | [12.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1525), [12.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1555) | Includes the "Plan completed" popup | Not started |

## 11. Activity and summary

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 75 | Your activity | [17.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-730), [17.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-849), [17.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-916), [17.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-983) | One screen, four tabs | Not started |
| 76 | Filter activity | [17.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1061) |  | Not started |
| 77 | Transfer status | [17.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1128) |  | Not started |
| 78 | Search activity | [17.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1176), [17.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1233) | Includes no results | Not started |
| 79 | Transaction details | [17.10](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1280), [17.11](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1315), [17.12](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1350) | Deposit, daily fare, fare saved | Not started |
| 80 | Monthly summary | [18.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1385) | Bar chart | Not started |
| 81 | Balance breakdown | [18.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1467) |  | Not started |

## 12. Notifications

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 82 | Notification inbox | [19.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1505), [19.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1571), [19.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1635) | Unread, all read, empty | Not started |
| 83 | Notification details | [19.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1658), [19.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1683), [19.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1707) | One screen, three types | Not started |

## 13. Profile and preferences

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 84 | Profile | [20.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-982) |  | Not started |
| 85 | Account settings | [20.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1096) |  | Not started |
| 86 | Personal information | [20.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1151) |  | Not started |
| 87 | Identity status | [20.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1180) |  | Not started |
| 88 | Preferences | [20.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1248) | Light/dark switch | Not started |
| 89 | Notification settings | [20.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1304), [20.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1331) |  | Not started |
| 90 | Privacy settings | [20.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1358), [20.09](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1385) |  | Not started |

## 14. Security

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 91 | Security overview | [21.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1202) |  | Not started |
| 92 | Account access options | [21.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1703) |  | Not started |
| 93 | Security information pages | [21.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-3669), [21.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-3755), [21.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-3841), [21.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-3927), [21.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-4013), [21.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-4099), [21.09](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-4185), [21.10](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-4271) | Eight pages sharing one layout; information only | Not started |

## 15. Help, legal and log out

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 94 | Help centre | [22.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1412) |  | Not started |
| 95 | Common questions | [22.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1478) |  | Not started |
| 96 | Question answers | [22.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1534), [22.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1554) |  | Not started |
| 97 | Contact support | [22.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1574), [22.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1601) | Includes the submitted popup | Not started |
| 98 | My requests | [22.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1618) |  | Not started |
| 99 | Request details | [22.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1649) |  | Not started |
| 100 | Legal and account | [23.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1674) |  | Not started |
| 101 | Terms and privacy | [23.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1728), [23.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1750) | Draft text only | Not started |
| 102 | Close account | [23.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1772) |  | Not started |
| 103 | Log out | [23.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1798) |  | Not started |

## Open points

Each one is settled before the screen it affects.

| Affects | Point | Recommendation | Decision |
|---|---|---|---|
| 1 | Navigation library | Expo Router, Expo's own navigation | Set up |
| 2–5 | The 3D artwork is not in the repo | Export the originals from the Figma page "Premium 3D Illustrations" | Agreed |
| 2 onwards | Button corners look tighter in the designs than the 28 in `design-tokens.json` | Follow the designs | Agreed |
| 5 | The car artwork is cut off on its right side, in the original too | Place the cut at the edge of the screen, as in the updated design | Agreed |
| All | Screens should not say PayDose is for Nigeria only | Leave out "Nigerian". Phone fields start with a fixed +234 | Agreed |
| 5 | Move Easy still says "your own verified Nigerian bank account" | Say "Withdraw to your own verified bank account." | Agreed |
| 11 | Figma confirms the PIN on a separate page, as step 7 of 7 | Use one page for both PINs, so registration has 6 steps | Agreed |
| 12 | Figma has an "Explore first" button | Leave it out, so "Verify my identity" is the only button | Agreed |
| 1–16 | No dark design for onboarding, registration and login | Keep these screens light. From 17 on, the app follows the phone's light or dark setting | Agreed |
| 23 | Home asks the user to verify twice, in the orange card and in a blue box | Keep only the orange card | Agreed |
| 17 | When is identity verified? | Before Home, right after sign-up. Nobody can skip it | Agreed |
| 17 | Screens for people who are not verified | Leave out the Wallet and Profile versions (05.03 and 05.05) | Agreed |
| 18 | How is identity verified? | An outside company checks the NIN and name automatically. The demo only pretends to | Agreed |
| 18 | A name and NIN do not prove who is typing them | Add a selfie check once we choose the company | Agreed |
| 21–22 | The deposit account can be delayed | Let verified people into Home while it is being set up | Agreed |
| 15 | Figma shows one field with hidden dots and no Resend | Use the same six boxes and countdown as the other codes | Agreed |
| 16 | The Reset password form is outside its screen in Figma, so the screen looks empty | Build it with the form in place, using our existing components | Agreed |
| 19 onwards | Several designs have "Preview…" buttons that exist only for the prototype | Move these choices to the hidden demo menu | Open |
| 39–44 | Designs say unused fare returns "at the agreed time" | Say 11:59 PM, as agreed | Open |
| 41, 52, 55 | Designs mention "special" or "exceptional" access to saved fare | Remove the wording, since emergency access is excluded for now | Open |
| 48 | "New plan" shows while a plan is active, but we agreed one active plan at a time | Hide it until the current plan ends | Open |
| 49 | No design for skipping a day or changing a plan, both agreed rules | Build them from our existing components, with no new design | Agreed |
| 74 | "Leftover saved fare follows your plan rules" is vague | Say it moves to the available balance the next day | Open |
| 79 | No record design for unused fare returning to saved fare | Reuse the transaction details layout | Agreed |
| Installable app | Android needs the `expo-system-ui` package to follow the phone's dark setting. Expo Go does not | Add it before we build an app you can install | Open |
| Installable app | The app icon and the phone's launch screen still use Expo's default picture. Expo Go does not show them | Replace both before we build an app you can install | Open |
