FROM golang:1.20

WORKDIR /app/

# Install librdkafka for the Confluent Kafka Go client
RUN apt-get update && apt-get install -y librdkafka-dev pkg-config build-essential

# Download modules
COPY go.mod go.sum ./
RUN go mod download

# Copy source and build Wallet Core binary
COPY . .
RUN CGO_ENABLED=1 GOOS=linux go build -o /usr/local/bin/walletcore ./cmd/walletcore

EXPOSE 8080
CMD ["/usr/local/bin/walletcore"]