# Imagem base derivada do Node
FROM node:18-alpine

# Diretório de trabalho
WORKDIR /app

# Copia apenas os arquivos mínimos necessários
COPY ./services/shipping /app/services/shipping
COPY ./proto /app/proto
COPY package.json /app/package.json

# Instala dependências
RUN npm install --production

# Porta exposta
EXPOSE 3001

# Executa o serviço de shipping
CMD ["node", "/app/services/shipping/index.js"]