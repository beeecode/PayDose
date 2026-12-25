# PayDose screen checklist

We build one screen at a time, in this order. A screen is marked **Implemented** only after it has been tested and confirmed on the iPhone. Then we start the next one.

The Figma file has 157 designs, most of them in light and dark. Many are states of the same screen, such as an error or a popup, so they come to **103 screens to build**. Each design number links to its light version in Figma. Light and dark are built together where a dark design exists.

**Status:** `Not started` → `Testing` → `Implemented`

**Progress:** 102 of 102 implemented. Phone code (7) was removed, because codes go by email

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
| 6 | Phone number | [02.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-450) | First form: text field and keyboard handling. The button is Continue, with no code | Implemented |
| 7 | Phone code | [02.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-482), [02.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-830) | Removed: codes go by email, so the phone number is not checked with a code | Removed |
| 8 | Your details | [02.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-523) | Also asks Male or Female, for the profile picture | Implemented |
| 9 | Email code | [02.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-562) | Six boxes with Resend countdown. Wrong code in the demo: `000000` | Implemented |
| 10 | Create password | [02.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-593) | Show/hide password | Implemented |
| 11 | Create PIN | [02.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-631), [02.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-662) | New PIN and Confirm PIN on one page, easy PINs refused | Implemented |
| 12 | Account created | [02.09](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-693) | Shows the first name. Sign-up pages close, so there is no going back | Implemented |

## 3. Log in and recovery

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 13 | Log in | [03.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-712) | Email or phone, with a wrong-details error | Implemented |
| 14 | Forgot password | [03.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-740) | Filled in with what was typed on Log in | Implemented |
| 15 | Reset code | [03.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-763) | Six boxes like Email code, with Resend countdown. The code always goes to the account's email | Implemented |
| 16 | Reset password | [03.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-786), [03.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=35-813) | Includes the "Password updated" popup, on top of this page | Implemented |

## 4. Identity check

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 17 | Verify your identity | [06.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1303) | Must be done before Home. "Log out" replaces "Not now" | Implemented |
| 18 | Enter your NIN | No design | Replaces the partner page (06.02). Simulated, no real NIN is checked. 11 digits and a box to tick | Implemented |
| 19 | Checking your identity | [06.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1367), [06.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1407) | About 3 seconds, then the "Identity verified" sheet. No going back | Implemented |
| 20 | Identity problem | [06.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1387) | Includes a small "Change your name" page, which has no design | Implemented |
| 21 | Setting up deposit account | [06.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1426) | "Go to Home" replaces "View empty wallet". Turns green after about 3 seconds | Implemented |
| 22 | Deposit account not ready | [06.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1446) | "Go to Home" added, because the person is already verified | Implemented |

## 5. The tabs before a plan

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 23 | Home, no plan yet | [05.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1203) | Five-tab bar and dark mode. The orange card says "Add money", because everyone here is verified | Implemented |
| 24 | How PayDose works | [05.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1248) | In the Plans tab. "Create my plan" replaces the verify button, and the cards have no arrows | Implemented |
| 25 | Activity, empty | [05.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=89-2104), [17.09](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1257) | Same design appears twice in Figma | Implemented |

## 6. Add money

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 26 | Wallet, verified and empty | [07.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1567) | Shows if the deposit account is ready. If not, "Add money" opens the setup screen, here and on Home. "Back to home" is left out | Implemented |
| 27 | Add money | [07.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1466) | Shows a full sample number, so it can be copied. Copy works with one tap | Implemented |
| 28 | Copy account details | [07.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1515) | Not needed as a screen. Copying happens on Add money (27) | Implemented |
| 29 | Share account details | [07.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1541) | Not needed as a screen. Add money (27) opens the phone's share menu | Implemented |
| 30 | Deposit pending | [07.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1601), [07.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1641) | Confirms by itself after 5 seconds, with the "Money received" popup. "View deposit" comes with the deposit receipt | Implemented |
| 31 | Deposit delayed | [07.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1621) | Choose "Is delayed" in the demo menu to see it. "Go to wallet" is added | Implemented |
| 32 | Wallet, first deposit | [07.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1660) | Shows by itself once there is money. Home's orange card becomes "Create your transport plan". "Withdraw" added, so money left after a plan can be withdrawn | Implemented |

## 7. Create a transport plan

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 33 | Plan introduction | [08.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-473) | Not needed. How PayDose works (24) already explains it | Implemented |
| 34 | Name your plan | [08.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-523) | Up to 30 characters. Every "Create plan" button opens this screen | Implemented |
| 35 | Daily fare | [08.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-554) | Morning + evening = daily fare. One of them can be empty, and each can be up to ₦100,000 | Implemented |
| 36 | Travel days | [08.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-593) | Monday to Friday already chosen. At least one day is needed | Implemented |
| 37 | Dates and payday | [08.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-638) | The phone's own date picker. Starts tomorrow or later, up to 3 months. Counts the travel days | Implemented |
| 38 | Release time | [08.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-676) | The phone's own time picker. Starts at 6:00 AM. Also chooses "Every travel day" (first choice) or "Once a week" release, with the unused-fare choice cards | Implemented |
| 39 | Unused fare choice | [09.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-710), [09.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-751) | Keep in wallet is already chosen. The other choice returns unused fare at 11:59 PM | Implemented |
| 40 | Review plan | [09.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-792), [09.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-829) | Popup with the real totals, the 1.5% PayDose fee and the total to pay. Also shows the plan name | Implemented |
| 41 | Protection rules | [10.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-866), [10.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-894) | Shows the agreed rules. Step 7 of 7 | Implemented |
| 42 | Save fare for plan | [10.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-922), [10.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-960) | Real balance, the total to pay (fare and fee) and what is left | Implemented |
| 43 | Not enough money | [10.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-998), [10.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1025) | Opens when the balance is too low. After adding money, "Continue my plan" comes back here | Implemented |
| 44 | Confirm plan with PIN | [10.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1052), [10.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1078), [10.09](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1104), [10.10](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1125) | Includes the "Plan started" popup. The money moves after the PIN. In the demo, `0000` is wrong for the sample person | Implemented |

## 8. Active plan, home and wallet

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 45 | New active plan | [11.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1146), [11.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1175) | Shown until the first fare release. The other pages of a running plan come after it. The first time, a popup offers phone notifications | Implemented |
| 46 | Home | [04.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=28-262), [04.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=86-1621) | The blue Home, shown while a plan is running. The eye hides every amount. The profile picture sits top right. Demo: press and hold the greeting to open the demo menu | Implemented |
| 47 | Wallet | [04.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=28-386) | Shown while a plan is running | Implemented |
| 48 | Your plans | [11.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-382) | No "New plan" button while a plan is running | Implemented |
| 49 | Plan details | [11.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1204) | The rules link no longer mentions early withdrawals | Implemented |
| 50 | Travel calendar | [11.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1301) | Real dates under each month. Tap a future day to skip it, or to use it again. Skipped days have their own look | Implemented |
| 51 | Today's fare | [11.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1373) | Main button is Withdraw. Called "This week's fare" with weekly release | Implemented |
| 52 | Saved fare rules | [11.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1403) | Same rule boxes as row 41. "Special access" box removed | Implemented |

## 9. Withdraw and bank accounts

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 53 | Withdrawal amount | [13.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-558) | Our own number pad. "00" instead of ".", because amounts are whole naira. The smallest amount is ₦100 (sample) | Implemented |
| 54 | Available balance explained | [13.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-618) | Says withdrawals are free | Implemented |
| 55 | Not enough available money | [13.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-649) | "Special access" wording removed | Implemented |
| 56 | Choose bank | [13.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-693) | The sample person has one bank account. "Nigerian" and the "Preview" link removed | Implemented |
| 57 | No bank account | [13.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-752) | Shown to a new person. "Add bank account" opens row 58 | Implemented |
| 58 | Find your bank | [14.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-774) | Four example banks with a working search | Implemented |
| 59 | Account number | [14.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-845) | Exactly 10 digits, shown while typing. A saved account is refused | Implemented |
| 60 | Checking your bank | [14.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-875), [14.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-901), [14.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-950) | Includes the confirm and saved popups, in one sheet. The new account is chosen for the withdrawal. "Preview" buttons removed | Implemented |
| 61 | Bank name mismatch | [14.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-927) | In the demo, `0000000000` causes it. "Get help" added | Implemented |
| 62 | Review withdrawal | [15.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1077) | Popup on Choose your bank. "From: You" shows the profile picture | Implemented |
| 63 | Withdrawal PIN | [15.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1117), [15.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1149) | Includes the wrong-PIN state. "Preview incorrect PIN" became "Cancel withdrawal". Today's fare is used first | Implemented |
| 64 | Sending your fare | [15.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1172), [15.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1196) | Includes the success popup. No back button. "Preview" buttons removed | Implemented |
| 65 | Transfer pending | [15.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1219), [15.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1243), [15.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1267) | Includes the failed and returned popups, in one popup. Choose "Is slow" or "Fails" in the demo menu to see it. Withdraw opens this page while a transfer is running | Implemented |
| 66 | Wallet after withdrawal | [15.09](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1290) | No separate page. The normal Wallet shows the latest withdrawal | Implemented |
| 67 | Withdrawal receipt | [16.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1325), [16.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1361), [16.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1397), [16.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1433) | One screen. It updates by itself when the status changes. Only a successful one can be shared | Implemented |
| 68 | Share receipt | [16.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1469) | A "Share" button added. It sends only what the card shows, as text | Implemented |
| 69 | Bank accounts | [14.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-981) | No bottom menu. When Profile opens this page, adding an account must return here | Implemented |
| 70 | Bank account details | [14.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1022) |  | Implemented |
| 71 | Remove bank account | [14.09](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=55-1054) | The last account can be removed. Withdraw then asks for a new one | Implemented |

## 10. Top-up and finished plans

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 72 | Top up plan | [12.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1429), [12.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1455) | Adds whole travel days, not any amount. The payday moves later. Opened with "Top up" on the plan pages | Implemented |
| 73 | Top-up PIN | [12.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1481), [12.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1504) | Includes the success popup | Implemented |
| 74 | Plan history | [12.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1525), [12.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=52-1555) | The popup opens by itself when a plan ends. It says how much was left over | Implemented |

## 11. Activity and summary

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 75 | Your activity | [17.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-730), [17.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-849), [17.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-916), [17.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-983) | One screen, four tabs. | Implemented |
| 76 | Filter activity | [17.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1061) | Choose a month in a popup. Opened with "Filter" in Activity | Implemented |
| 77 | Transfer status | [17.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1128) | Opened from Filter. Shows real withdrawals that are pending, failed or returned | Implemented |
| 78 | Search activity | [17.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1176), [17.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1233) | Includes no results. Also finds dates and statuses | Implemented |
| 79 | Transaction details | [17.10](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1280), [17.11](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1315), [17.12](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1350) | Deposit, fare saved, top-up, daily fare, unused fare and leftover. Withdrawals open the receipt (67) | Implemented |
| 80 | Monthly summary | [18.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1385) | One bar for each day with a withdrawal, up to the latest 7. Opened from Activity | Implemented |
| 81 | Balance breakdown | [18.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1467) | Adds a row for withdrawals in progress, so the numbers always add up | Implemented |

## 12. Notifications

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 82 | Notification inbox | [19.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1505), [19.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1571), [19.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1635) | Opened with the bell, or from a card on the simple Home. New ones are highlighted. Each new one also shows on the phone if the user allowed it, and tapping it opens the details. Hidden amounts stay hidden. Sent from the phone itself; real push needs the backend | Implemented |
| 83 | Notification details | [19.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1658), [19.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1683), [19.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=60-1707) | Opening one marks it read. Also used for deposits, failed and returned withdrawals, and the end of a plan | Implemented |

## 13. Profile and preferences

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 84 | Profile | [20.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-982) | Shows a male or female picture, as chosen at sign-up. Opens account details, security, preferences, help, terms and log out | Implemented |
| 85 | Account settings | [20.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1096) | Adding a bank account from here returns to the list of accounts | Implemented |
| 86 | Personal information | [20.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1151) | Phone and email are partly hidden. The name cannot be edited. Male or Female can be changed here, and the profile picture changes with it | Implemented |
| 87 | Identity status | [20.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1180) | Shows only the last 4 digits of the NIN. No "Start verification", because everyone here is verified | Implemented |
| 88 | Preferences | [20.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1248) | The app follows the phone until the user turns the Dark mode switch on or off here | Implemented |
| 89 | Notification settings | [20.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1304), [20.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1331) | Only the daily fare reminder can be turned off. Save goes back. If phone notifications are off, a box offers to turn them on or open the phone's settings | Implemented |
| 90 | Privacy settings | [20.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1358), [20.09](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1385) | The same setting as the eye on Home. Also opened from Security | Implemented |

## 14. Security

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 91 | Security overview | [21.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1202) | Opens support, privacy settings and account access options | Implemented |
| 92 | Account access options | [21.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=66-1703) | Lists the eight security pages | Implemented |
| 93 | Security information pages | [21.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-3669), [21.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-3755), [21.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-3841), [21.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-3927), [21.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-4013), [21.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-4099), [21.09](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-4185), [21.10](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=124-4271) | Change password and Change PIN really work, and ask for the current one first. Account recovery opens the forgot password steps. The other five only give information | Implemented |

## 15. Help, legal and log out

| # | Screen | Figma | Notes | Status |
|---|---|---|---|---|
| 94 | Help centre | [22.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1412) | Opened from Profile. "Get help" buttons on other screens open Contact support (97) directly | Implemented |
| 95 | Common questions | [22.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1478) | Three questions, with answers that match the agreed rules | Implemented |
| 96 | Question answers | [22.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1534), [22.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1554) | "Learn more" opens the plan or the bank accounts. The plan pages need an active plan | Implemented |
| 97 | Contact support | [22.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1574), [22.06](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1601) | The topic is filled in from where the user came from, and can be changed. Nothing is really sent | Implemented |
| 98 | My requests | [22.07](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1618) | Shows the requests made in the demo. A text says so when there are none | Implemented |
| 99 | Request details | [22.08](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1649) | Every request stays open in the demo | Implemented |
| 100 | Legal and account | [23.01](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1674) | Opened from Profile | Implemented |
| 101 | Terms and privacy | [23.02](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1728), [23.03](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1750) | Draft text only. "Special access" removed | Implemented |
| 102 | Close account | [23.04](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1772) | Shows the remaining money, the active plan and pending withdrawals, then opens Contact support. Nothing is deleted | Implemented |
| 103 | Log out | [23.05](https://www.figma.com/design/CD2cjp3FUSXkgKmuuGd00k?node-id=63-1798) | Opened from Profile. The plan and the money stay | Implemented |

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
| 11 | Figma confirms the PIN on a separate page, as step 7 of 7 | Use one page for both PINs. With the phone code removed, registration has 5 steps | Agreed |
| 44, 63, 73 | Figma shows one field for the PIN | Use four boxes, like Create PIN | Agreed |
| 12 | Figma has an "Explore first" button | Leave it out, so "Verify my identity" is the only button | Agreed |
| 1–16 | No dark design for onboarding, registration and login | Keep these screens light. From 17 on, the app follows the phone's light or dark setting | Agreed |
| 23 | Home asks the user to verify twice, in the orange card and in a blue box | Keep only the orange card | Agreed |
| 17 | When is identity verified? | Before Home, right after sign-up. Nobody can skip it | Agreed |
| 17 | Screens for people who are not verified | Leave out the Wallet and Profile versions (05.03 and 05.05) | Agreed |
| 18 | How is identity verified? | An outside company checks the NIN and name automatically. The demo only pretends to | Agreed |
| 18 | A name and NIN do not prove who is typing them | Add a selfie check once we choose the company | Agreed |
| 18 | The agreement sentence names no company yet | Name the company and have the wording checked before real NINs are used | Open |
| 21–22 | The deposit account can be delayed | Let verified people into Home while it is being set up | Agreed |
| 15 | Figma shows one field with hidden dots and no Resend | Use the same six boxes and countdown as the other codes | Agreed |
| 16 | The Reset password form is outside its screen in Figma, so the screen looks empty | Build it with the form in place, using our existing components | Agreed |
| 19 onwards | Several designs have "Preview…" buttons that exist only for the prototype | Move these choices to the hidden demo menu. Press and hold the greeting on Home to open it | Agreed |
| 33 | The plan introduction looks very similar to How PayDose works (24), so people would read two introductions | Leave 33 out, so "Create my plan" opens "Name your plan" | Agreed |
| 39–44 | Designs say unused fare returns "at the agreed time" | Say 11:59 PM, as agreed | Agreed |
| 41, 52, 55 | Designs mention "special" or "exceptional" access to saved fare | Remove the wording, since emergency access is excluded for now | Agreed |
| 48 | "New plan" shows while a plan is active, but we agreed one active plan at a time | Hide it until the current plan ends | Agreed |
| 49 | No design for skipping a day or changing a plan, both agreed rules | Build them from our existing components, with no new design | Agreed |
| 74 | "Leftover saved fare follows your plan rules" is vague | Say it moves to the available balance the next day | Agreed |
| 79 | No record design for unused fare returning to saved fare | Reuse the transaction details layout | Agreed |
| 38, 46, 51 | Co-workers withdraw weekly to pay fewer POS charges | Each plan chooses daily or weekly release. Weekly releases the rest of the week (Monday to Sunday) on its first travel day. Unused fare returns at 11:59 PM on the week's last travel day. Released days can't be skipped. Daily stays the first choice | Agreed |
| All | Make the app feel more interactive, using the "Bring a friend" design's motion | Buttons and Home's round buttons shrink a little while pressed and spring back. Icon cards shrink and their icon pops. On Add money, "Tap to copy" rolls to "Copied" with a small confetti burst. Balances on Home and balance cards count to their new amount. Nothing moves when the phone's Reduce Motion is on. The invite feature itself is not built | Agreed |
| Installable app | Android needs the `expo-system-ui` package to follow the phone's dark setting. Expo Go does not | Added, with the app ID com.paydose.app and the build settings in eas.json | Agreed |
| Installable app | The app icon and the phone's launch screen used Expo's default picture. Expo Go does not show them | Done: the icon is the PayDose mark on brand blue (#2045E8), with Android and web versions. The launch screen shows the PayDose logo on brand blue, the same size as the logo animation that follows. Check both in the first installable build | Agreed |
| 36–44, 54, 65 | The fee. The demo shows ₦0 everywhere | Charge 1.5% of each plan from the first day, shown before the user agrees. Users then never see the price change after launch. The fee is added on top of the plan (and of each top-up), rounded up to whole naira and not refunded. Adding money and withdrawing are free. Now in the screens, with its own "PayDose fee" record in Activity | Agreed |
| 6–7, 15 | Sign-in codes by text message cost money for each message | Send every code by email. Remove Phone code (7). The phone number is still asked for, with +234, but not checked with a code. Sign-up has 5 steps | Agreed |
| 8, 84, 86 | The profile showed initials only | Ask Male or Female at sign-up and show a matching picture on Profile. It can be changed in Personal information | Agreed |
