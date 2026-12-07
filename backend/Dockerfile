
FROM node:22-bookworm-slim

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm ci

# Copiar el código del backend
COPY . .

# Compilar TypeScript
RUN npm run build

# Puerto de la API
EXPOSE 3000

# Iniciar servidor
CMD ["npm", "start"]
