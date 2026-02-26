# Create Italian Expressions Learning App (Personal Use)

## Overview

Create a personal web application for learning 500 Italian expressions based on:
1. **Reference architecture**: "Idiom-Learning-App-main.zip" (attached)
2. **Expression data**: "italian_expressions_500.txt" (attached) - 500 Italian expressions with Japanese explanations

## Important: Data Parsing Instructions

The text file contains 500 Italian expressions in the following format:
```
[Number].
[Italian Expression] + [Grammar pattern if applicable]

[Grammar explanation in Japanese]

例文：
[Italian example sentence]
例文訳：
[Japanese translation of example]
```

**Note**: The text file has some spacing issues from PDF extraction (e.g., "c he" should be "che", "o mbra" should be "ombra"). Please fix these when parsing.

### Data Conversion Task

Parse the text file and convert to JSON format at `src/data/expressions.json`:

```json
{
  "expressions": [
    {
      "id": 1,
      "expression": "Avere a che fare con ～",
      "grammarNote": "～と関係がある／～を扱う",
      "example": "Devo avere a che fare con clienti molto esigenti ogni giorno nel mio lavoro.",
      "translation": "私は仕事で毎日とても要求の厳しい顧客と向き合わなければなりません。",
      "session": 1
    },
    {
      "id": 2,
      "expression": "Non appena + 直接法",
      "grammarNote": "～するとすぐに",
      "example": "Non appena ho ricevuto la notizia, ho deciso di cambiare completamente strategia.",
      "translation": "その知らせを受け取るや否や、私は戦略を完全に変えることにしました。",
      "session": 1
    }
  ]
}
```

**Session assignment**: 
- Expressions 1-20 → session: 1
- Expressions 21-40 → session: 2
- ... and so on
- Total: 25 sessions (500 ÷ 20 = 25)

## Requirements

### Basic Configuration
- React 18 + Tailwind CSS + Framer Motion
- Project name: `italian-expressions-app`
- 500 expressions divided into 25 sessions (20 expressions each)
- **No Firebase authentication (personal use only)**
- All data saved to localStorage
- No category filtering needed

### Feature Requirements

#### 1. Quiz Functionality
- Display: Italian expression + grammar pattern + example sentence
- Choices: Select correct Japanese meaning (grammarNote) from 4 options
- Audio: Read Italian example sentence using Web Speech API (lang: 'it-IT')
- Immediate feedback after answer selection
- Show correct answer and translation after answering

#### 2. Progress Saving (localStorage)
Save the following with prefix `italian-app-`:
- `italian-app-progress`: Session completion status and scores
- `italian-app-history`: Study history (date, session, score)
- `italian-app-lastSession`: Last studied session number
- `italian-app-favorites`: Favorited expression IDs

Data structure example:
```javascript
// italian-app-progress
{
  "1": { "completed": true, "score": 85, "lastAttempt": "2025-01-04" },
  "2": { "completed": false, "score": null, "lastAttempt": null }
}

// italian-app-favorites
[1, 15, 42, 88, 156]
```

#### 3. Favorites Feature (New)
- Add heart icon button to each expression (during quiz and in results)
- Toggle favorite status on click
- Save favorites to localStorage
- Dashboard shows "Favorites" section with count
- "Favorites List" page showing all favorited expressions with:
  - Expression and grammar note
  - Example sentence with audio button
  - Japanese translation
  - Remove from favorites button
- "Quiz Favorites" button: Start quiz using only favorited expressions
  - If fewer than 4 favorites, show message asking to add more
  - Questions use all favorites, wrong choices from non-favorites

#### 4. Dashboard
- App title: "Italian Expressions Learning App"
- Overall progress: "X / 25 sessions completed"
- Progress bar visualization
- Session list showing:
  - Session number and expression range (e.g., "Session 1: #1-20")
  - Status badge: "Not Started" / "In Progress" / "Completed"
  - Score (if attempted): "85%"
  - "Start" / "Continue" / "Retry" button
- Favorites section:
  - Favorite count: "❤️ 12 expressions"
  - "View Favorites" button
  - "Quiz Favorites" button (disabled if < 4 favorites)
- "Continue Learning" button (goes to next incomplete session)

#### 5. Session Screen
- Header: "Session X" with progress (e.g., "5 / 20")
- Question card showing:
  - Expression with grammar pattern
  - Example sentence in Italian
  - Audio button (speaker icon)
- 4 choice buttons with Japanese meanings
- Visual feedback: green for correct, red for incorrect
- After answering: show correct answer and full translation
- "Next" button to proceed
- Favorite button (heart icon) on each question

#### 6. Results Screen
- Score display: "16 / 20 correct (80%)"
- Message based on score:
  - 90-100%: "Excellent! 素晴らしい！"
  - 70-89%: "Good job! よくできました！"
  - Below 70%: "Keep practicing! 頑張りましょう！"
- Review section: List all questions with:
  - Your answer (marked correct/incorrect)
  - Correct answer
  - Favorite button
- Buttons: "Retry Session" / "Next Session" / "Back to Dashboard"

### UI Requirements
- Dark theme (following reference app)
- Primary background: #0a0a0a
- Secondary background: #1a1a1a
- Accent color: #3b82f6 (blue)
- Favorite color: #ef4444 (red) for heart icons
- Responsive design (mobile-friendly)
- Smooth animations using Framer Motion

### Features to Remove (from reference app)
- Firebase authentication (login/register)
- Google sign-in
- Category filtering
- User context (AuthContext)

### File Structure

```
italian-expressions-app/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Common/
│   │   │   ├── Header.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   ├── Dashboard/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ProgressCard.jsx
│   │   │   ├── SessionList.jsx
│   │   │   └── FavoriteSection.jsx
│   │   ├── Favorites/
│   │   │   └── FavoriteList.jsx
│   │   ├── Session/
│   │   │   ├── SessionScreen.jsx
│   │   │   ├── QuestionCard.jsx
│   │   │   ├── ChoiceButton.jsx
│   │   │   ├── AudioButton.jsx
│   │   │   └── FavoriteButton.jsx
│   │   └── Results/
│   │       ├── ResultScreen.jsx
│   │       └── ScoreCard.jsx
│   ├── contexts/
│   │   ├── ProgressContext.jsx
│   │   └── FavoriteContext.jsx
│   ├── hooks/
│   │   ├── useProgress.js
│   │   ├── useSpeech.js
│   │   ├── useFavorites.js
│   │   └── useLocalStorage.js
│   ├── data/
│   │   └── expressions.json (all 500 expressions)
│   ├── utils/
│   │   ├── questionGenerator.js
│   │   ├── speechSynthesis.js
│   │   └── storage.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── start.bat
├── install.bat
└── README.md
```

### start.bat

```bat
@echo off
chcp 65001 > nul
echo ========================================
echo   Italian Expressions Learning App
echo   イタリア語表現学習アプリ
echo ========================================
echo.
echo Starting the application...
echo アプリを起動しています...
echo.
cd /d "%~dp0"
start "" http://localhost:3000
npm start
```

### install.bat (for first-time setup)

```bat
@echo off
chcp 65001 > nul
echo ========================================
echo   Italian Expressions Learning App
echo   初回セットアップ
echo ========================================
echo.
echo Installing dependencies...
echo 依存パッケージをインストールしています...
echo.
cd /d "%~dp0"
npm install
echo.
echo ========================================
echo   Installation complete!
echo   インストール完了！
echo.
echo   To start the app, double-click:
echo   アプリを起動するには以下をダブルクリック:
echo   start.bat
echo ========================================
pause
```

### README.md (in Japanese)

```markdown
# Italian Expressions Learning App
# イタリア語表現学習アプリ

500のイタリア語表現をクイズ形式で学習できる個人用Webアプリケーションです。

## 機能

- **500表現・25セッション**: 各セッション20表現
- **クイズ形式**: 4択問題で即座にフィードバック
- **音声読み上げ**: イタリア語例文の発音（Web Speech API）
- **進捗保存**: ローカルストレージで自動保存
- **お気に入り機能**: 重要な表現をマークして復習
- **ダークテーマ**: 目に優しいモダンなUI

## 必要環境

- Node.js 14以上
- モダンブラウザ（Chrome推奨）

## セットアップ

### 初回のみ
1. `install.bat` をダブルクリック
2. インストール完了を待つ

### 起動方法
1. `start.bat` をダブルクリック
2. ブラウザが自動で開きます
3. http://localhost:3000 でアプリが表示されます

### 終了方法
- コマンドプロンプトウィンドウを閉じる
- または `Ctrl + C` を押す

## 使い方

### ダッシュボード
- 全体の進捗を確認
- セッションを選んで学習開始
- お気に入り表現の管理

### クイズ
1. イタリア語表現と例文を読む
2. 🔊ボタンで発音を聞く
3. 4つの選択肢から正しい日本語訳を選ぶ
4. ❤️ボタンでお気に入りに追加

### お気に入り
- 学習中に❤️ボタンでマーク
- ダッシュボードから一覧表示
- お気に入りだけでクイズも可能

## データ

- 進捗データはブラウザのローカルストレージに保存
- データをクリアするにはブラウザの設定からローカルストレージを削除

## トラブルシューティング

### 音声が再生されない
- ブラウザがChromeか確認
- ブラウザの音声設定を確認

### アプリが起動しない
- Node.jsがインストールされているか確認
- `install.bat`を再実行

## 技術スタック

- React 18
- Tailwind CSS
- Framer Motion
- Web Speech API
```

### Technical Notes

1. **localStorage keys**: All keys must start with `italian-app-`
2. **Speech synthesis**: Use `lang: 'it-IT'` for Italian pronunciation. Handle cases where speech is unavailable gracefully (show toast message, don't crash)
3. **Question generation**: 
   - Select 3 wrong answers randomly from other expressions in different sessions when possible
   - Shuffle all 4 choices
4. **Session calculation**: `Math.ceil(expressionId / 20)` to get session number
