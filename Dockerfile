FROM python:3.11-slim

WORKDIR /app

# ファイルをコンテナにコピー
COPY . .

# ポート8080を公開
EXPOSE 8080

# サーバーを起動
CMD ["python3", "server.py"]
