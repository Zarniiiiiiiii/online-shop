# Folosim o imagine oficială Node, mică
FROM node:22-alpine

# Setăm directorul de lucru în container
WORKDIR /app

# Copiem doar fișierele de dependințe mai întâi (optimizare cache)
COPY package*.json ./

# Instalăm dependințele
RUN npm install

# Acum copiem restul proiectului
COPY . .

# Vite rulează implicit pe portul 5173
EXPOSE 5173

# Pornim serverul de dev Vite și îl facem accesibil din afară
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
