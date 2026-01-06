const fs = require('fs');
const requestHandler = (req,res)=>{
    const url = req.url;
    const method = req.method;

    if(req.url === '/'){

        res.setHeader('Content-Type','text/html');
        fs.readFile('formValue.txt' , 'utf8', (err, data)=>{
        res.setHeader('Content-Type','text/html');
        res.end(
            `
            <form action = "/message" method="POST">
            <label>Name:</label>
            <input type="text" name="message">
            <button type="submit">add</button>
            </form>

            `
        )
    })}
    else if(req.url === '/message' && method === 'POST'){
        res.setHeader('Content-Type','text/html');
        let datachunks = [];
        req.on('data', (chunks)=>{
            //console.log(chunks);
            datachunks.push(chunks);
        })

        req.on('end', ()=>{
            let combineBuffer = Buffer.concat(datachunks);
            console.log(combineBuffer.toString());
            let val = combineBuffer.toString().split("=")[1];
            console.log(val);

            fs.writeFile('formValue.txt', val , (err)=>{
                if(err)
                    console.log("Error:", err);
            
                res.statusCode = 302;
                res.setHeader('Location', '/');
                res.end();
            })
        });
    }
    else if(req.url === '/read'){
        res.setHeader('Content-Type','text/html');
        fs.readFile('formValue.txt' , (err, data)=>{
        console.log(data.toString());
        res.end(`
            <h1>${data.toString()}</h1>
            `);
        })
    }
    else{
        res.statusCode = 404;
        res.end('Page Not Found');
    }
}

module.exports = requestHandler;