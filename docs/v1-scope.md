This scope touches the basic setups  , of all the services  , and docker compose for running them locally 

1. first is the docker compose at root. for the infra. 
-> we need the postgres image then set env for it 
-> minio image and then its root pass word and username 

** No need for redis  healthchecks replicas etc. no need for v1 

2. .env .env.example in apps/server 
we need  database_url , s3_endpoint , s3_access__key , s3_secret_key , groq_api _key bun will auto load .env - no dotenv package ever. 

3. then we need shared zod schema in packages/shared ( because all apps will share this )

core nouns only 
-> Video ( id , filename , status , duration )
-> Chunk ( videoId , startTime , endTIme , texxt ,source : "transcript" | "ocr")
-> job payload , query request/ response 

4. first migration ( plain sql , no orm )
inside apps/server/migrations we will write 001_init.sql : to create all three tables vector , videos , chunks. chunk will get embedding vector ( 1024) bge m3 dimension


