//add env variables at run time 
LOCAL_VAR='0x001' LOCAL_VAR2='0x002' node program.js

//run without dotenv installation with a .env file 
node --env-file='./.env' program.js
