v1 will contain 
-> user can add videos via api ( one at a time )
-> system will process it async way -> transcript ( whisper) + ocr on frames , chunks stored with timestamps + embeddings 
-> ask natural language questions back to ai via api , get ans with video timestamps cited. 


v1 will not include:
-> auth 
-> batch requests 
-> web ui  no
-> no dgraph , no reranker , no llava 
-> mp4 only , no deploy , everything local 

