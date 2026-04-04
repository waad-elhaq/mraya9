const {MongoClient, Collection} = require("mongodb")
require("dotenv").config({path: "./config.env"})

async function main(){
    const db = process.env.ATLAS_URI
    const client = new MongoClient(db)

    try{
        await client.connect()

        const collections = await client.db("mray9a").collections();
        const mray9a = client.db("mray9a")

        collections.forEach(Collection => {
            console.log(Collection.collectionName)
        });
    }catch(e){
        console.error(e)
    }finally{
        await client.close()
    }
}

main()