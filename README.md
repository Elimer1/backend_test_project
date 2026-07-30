## backend_test_project

## run comands for installion etc

npm init -y
npm install express mongodb dotenv @supabase/supabase-js

# create dockerFile and docker-compose

docker compose up --build

## Databases

mongodb
supabase

## routes

# soldier routes

wrote my soldier routes using mongodb as the fields are evolving and they contain lists

# POST/soldiers/:soldierId/benefits/

this route receives soldier id via the path and the rest through the body
the route creates a new benefits record of the soldier with the basic meal benefit and a list with the history of his benefits

# GET/soldiers/:soldierId/benefits/

this route receives soldier id via the path and returns the soldier details with all his history

# PATCH/soldiers/:soldierId/benefits/

this route ends the soldiers current benefit period and creates a new one for him
