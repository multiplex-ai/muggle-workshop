# Fieldnotes signup workshop

A new user verifies their email. They expect to see their dashboard, but the app sends them back to sign-in. Can you catch it, fix it and show what changed?

This is a deliberately broken practice app. It has no dependencies, accounts, email delivery, analytics or database. Use the sample address provided. The simulated inbox belongs to the current tab.

## Try it in a browser

Open `index.html` or start the local server below. Select **Create account**, then **Verify email** in the demo inbox. Record the heading you see. Select **Start over** to repeat.

## Make your own copy

1. Sign in to GitHub. Choose **Use this template → Create a new repository** and name your copy `my-fieldnotes`. Choose your own account as the owner.
2. In your copy, select **Code** and copy its HTTPS address. In a terminal replace YOUR-USERNAME below. You need Git and Node.js 20 or later. No package installation is needed.

```sh
git clone https://github.com/YOUR-USERNAME/my-fieldnotes.git
cd my-fieldnotes
git switch -c fix/verification
node server.mjs
```

Open [the local app](http://127.0.0.1:4173/). Keep that terminal open. The app is served on your laptop. A remote crawler cannot open your loopback address.

## Ask your agent

Open the project in your agent. If Muggle Works is installed, use Muggle Do. Use the local browser target and this instruction.

> Check the signup flow at http://127.0.0.1:4173/. Click Create account, then Verify email inside the simulated inbox. The next heading must be Dashboard. Capture the failure, fix only the redirect, reload and repeat the same steps. Verify that Save walk changes to Walk saved. Preserve the demo inbox and Start over. Show both screenshots. Open a pull request against main in my own copy. Do not merge it.

With Studio alone, run the same browser steps and save the report. No code change is required. A failed first check is the expected result on the original app.

## Review your pull request

If your agent already opened a pull request, review it in your own repository. Otherwise review the diff in a second terminal in your copy. If only the redirect changed in app.js, run these commands.

```sh
git diff
git add app.js
git commit -m "Open the dashboard after email verification"
git push -u origin fix/verification
```

Select **Compare & pull request** in your copy. Check the base is **your account / my-fieldnotes / main**. Include the expected page, both observed pages and screenshots from this demo only. If the automated walkthrough is unavailable, attach the two screenshots yourself. Leave the request open for review.

## No local setup

Use the hosted demo if the facilitator provides one. Or download the files and open `index.html` directly. To see the corrected version without Git, change the value of `pageAfterVerification` in your own copy of `app.js` to `'dashboard'` and reload. Keep your recording or notes separate from a Muggle run report.

## 中文简版

点击 **Use this template → Create a new repository**，在自己的 GitHub 账号下创建 `my-fieldnotes`。按上方命令克隆并启动应用。选择 **Create account**，在模拟收件箱中点击 **Verify email**。首次会回到 **Sign in**。请智能体只修复跳转，刷新后重试，确认出现 **Dashboard**，再点击 **Save walk**。把修复前后的截图放进自己仓库的合并请求，保留待审状态。只用 Studio 的参加者可直接保存检查报告。全程无需真实邮箱。
