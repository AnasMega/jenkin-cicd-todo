#node  from official diarectory
FROM node:22

#Setting current directory
WORKDIR /app

#copy files
COPY package*.json ./

#Install dependies
RUN npm install

#copy other files 
COPY . .
 
#port expose 
EXPOSE 3000

#command to run app
CMD [ "node", "server.js" ]
