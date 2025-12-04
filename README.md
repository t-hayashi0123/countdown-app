# Countdown App - 大学受験カウントダウンカレンダー

受験日をカウントダウンしながら、毎日応援メッセージが表示されるWebアプリです。

## 特徴

- 📅 **最大10個の試験を登録可能** - 試験日と試験名を入力するだけ
- ⏳ **カウントダウン表示** - 残り日数を大きく表示
- 📋 **最大4個同時表示** - 画面に2×2グリッドで試験を表示
- 🗓️ **曜日自動表示** - 試験日の後に（月）（火）などを自動付与
- 💾 **ブラウザで保存** - データはブラウザのローカルストレージに保存（ブラウザを閉じても消えません）
- 🎨 **受験応援デザイン** - 薄い青～紫のグラデーション背景で落ち着いた見た目
- 🔄 **古いブラウザ対応** - IE11でも動作
- 📱 **モバイル対応** - タブレット・スマホからのアクセスに最適化

## セットアップ・実行方法

### 前提条件

- Linux Mint にDocker & Docker Composeがインストール済み（なければ下記参照）

### Dockerのインストール（初回のみ）

```bash
# Dockerをインストール
sudo apt update
sudo apt install -y docker.io docker-compose

# Dockerのインストール確認
docker --version
docker-compose --version

# 現在のユーザーをdockerグループに追加（sudoなしで実行するため）
sudo usermod -aG docker $USER

# グループ変更を反映（ログアウト＆ログインするか、下記で反映）
newgrp docker
```

### コンテナの起動

```bash
# countdown-appフォルダに移動
cd /home/tatsuji/workspace/countdown-app

# Dockerコンテナをビルド＆起動（sudoが必要な場合）
sudo /usr/local/bin/docker-compose up -d

# コンテナが起動したか確認
sudo docker ps
```

または、dockerグループに追加済みの場合：

```bash
cd /home/tatsuji/workspace/countdown-app
docker-compose up -d
docker ps
```

### ブラウザでアクセス

1. **Linux Mintのターミナルで自分のIPアドレスを確認**
   ```bash
   hostname -I
   ```
   例えば `192.168.1.100` のような値が表示されます

2. **タブレットのFirefoxで以下のURLにアクセス**
   ```
   http://192.168.1.100:8080
   ```

### コンテナを停止・再開

```bash
# コンテナを停止
sudo /usr/local/bin/docker-compose down

# コンテナを再開
sudo /usr/local/bin/docker-compose up -d

# ログを確認
sudo /usr/local/bin/docker-compose logs -f
```

## 使い方

1. **試験を登録**
   - 「試験登録」セクションで試験日（YYYY-MM-DD形式）と試験名を入力
   - 「登録」ボタンをクリック

2. **カウントダウン表示**
   - 登録した試験がカウントダウンカード（2×2グリッド、最大4個）で表示されます
   - 試験日に曜日が自動表示されます
   - カウントダウンは日数のみ表示
   - 試験日を過ぎた試験は自動的に非表示になります

3. **試験を削除**
   - 登録済み試験一覧から「削除」ボタンで削除可能

4. **自動更新**
   - ページをリロードしなくても、1分ごとにカウントダウンが自動更新されます

## ファイル構成

```
countdown-app/
├── index.html          # メインHTML
├── styles.css          # CSSスタイル（グラデーション背景など）
├── app.js              # JavaScriptロジック
├── server.py           # Pythonサーバー
├── Dockerfile          # Docker設定
├── docker-compose.yml  # Docker Compose設定
└── README.md           # このファイル
```

## データ保存について

- すべてのデータはブラウザの **ローカルストレージ** に保存されます
- ブラウザのキャッシュ・Cookieをクリアするとデータが消えるため、注意してください
- サーバー側にはデータは保存されません

## 古いブラウザでの動作確認

- ✅ Firefox（最新＆旧バージョン）
- ✅ IE11
- ✅ その他のモダンブラウザ

## トラブルシューティング

### コンテナが起動しない場合
```bash
# ログを確認
docker-compose logs

# コンテナを再ビルド
docker-compose build --no-cache
docker-compose up -d
```

### IPアドレスでアクセスできない場合
- Linux Mintとタブレットが同じWiFiネットワーク上にあるか確認
- ファイアウォール設定でポート8080が開いているか確認
  ```bash
  sudo ufw allow 8080
  ```

### ブラウザでスタイルが反映されない場合
- ブラウザのキャッシュをクリアしてリロード（Ctrl+Shift+Delete）

## ライセンス

自由に使用・改変・配布してください。

## 応援メッセージについて

このアプリには30個の大学受験応援メッセージが含まれています。毎日異なるメッセージが表示されるので、勉強のモチベーション維持に役立てください。

---

**頑張れ！君の努力は絶対に実を結ぶ！** 💪
