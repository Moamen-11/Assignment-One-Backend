const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const userFilePath = path.resolve('./users.json');
const PORT = 3000;


async function readUsers() {
    const data = await fs.readFile(userFilePath, "utf-8").catch((err) => {
        console.error("Error reading file:", err);
    });
    return JSON.parse(data || "[]");    
}



async function writeUsers(users) {
    return await fs.writeFile(userFilePath, JSON.stringify(users, null , 2)).catch((err) => {
        console.error("Error writing file:", err);
    });
}


function responseFormat({res , statusCode=200 , data=undefined , message="done" , err=undefined}){
    res.writeHead(statusCode , {"Content-Type" : "application/json"});
    res.write(JSON.stringify({
    data,
    message,
    err,
    statusCode
}, null, 2));
    res.end();
}


const server = http.createServer(async (req, res) => {
    const { method, url } = req;

    if (url === '/users' && method === 'GET') {
        try {
            const users = await readUsers();

            responseFormat({
                res,
                data: { users }
            });

        } catch (error) {
            console.log(error);

            responseFormat({
                res,
                statusCode: 500,
                err: error.message,
                message: "Internal Server Error"
            });
        }

    } else if (url.startsWith('/user/') && method === 'GET') {
        try {
            const id = Number(url.split('/')[2]);

            const users = await readUsers();

            const user = users.find((user) => user.id === id);

            if (!user) {
                responseFormat({
                    res,
                    statusCode: 404,
                    message: 'User Not Found'
                });
            }

            responseFormat({
                res,
                data: { user }
            });

        } catch (error) {
            console.log(error);

            responseFormat({
                res,
                statusCode: 500,
                err: error.message,
                message: "Internal Server Error"
            });
        }

    } else if ( url === '/user' , method === 'POST'){
        let body = "";
        req.on("data" , (chunk) => {
            body += chunk;
        })
        req.on("end" , async() => {
            try {
                const { name , email , age , gender } = JSON.parse(body);
                const users = await readUsers();
                if(users.some((user => user.email === email))){
                    return responseFormat({
                        res,
                        statusCode: 409,
                        message: "User Already Exists"
                    });
                }

                const id = users.length ? users[users.length - 1].id + 1 : 1;

                const newUser = { id , name , email , age , gender };
                users.push(newUser);

                writeUsers(users);
                responseFormat({
                    res,
                    data: {user: newUser},
                    message: "User Created successfully",
                    statusCode: 201
                });
            
            } catch (error) {
                responseFormat({
                res,
                statusCode: 500,
                err: error.message,
                message: "Internal Server Error"
            });
            }
        })  
    }

    else if( url.startsWith("/user/") && method === "DELETE"){
        try {
            const id = Number(url.split("/")[2]);
            const users = await readUsers();
            const userIndex = users.findIndex((user) => user.id === id );
            if(userIndex === -1){
                return responseFormat({
                    res,
                    statusCode : 401,
                    message: "User Not Found"
                });
            }

            users.splice(userIndex,1);
            writeUsers(users);
            responseFormat({
                res,
                message:"User Deleted Successfully",
            });

        } catch (error) {
            responseFormat({
                res,
                statusCode: 500,
                err: error.message,
                message: "Internal Server Error"
            });
        }
    }

    else if(url.startsWith("/user/") && method === 'PATCH'){
        let body = "";
        req.on("data" , (chunk) => {
            body += chunk;
        })
        req.on("end" , async() => {
            try {
                const { name , email , age , gender } = JSON.parse(body);
                const users = await readUsers();
                const id = Number(url.split("/")[2]);

                const user = users.find((user) => user.id === id);
                if(!user){
                    return responseFormat({
                        res,
                        statusCode: 404,
                        message: "User Not Found"
                    });
                }

                if(email && users.some((user) => user.email === email && user.id !== id)){
                    return responseFormat({
                        res,
                        statusCode: 409,
                        message:"User Already Exists"
                    });
                }

                name ? (user.name = name) : null;
                email ? (user.email = email) : null;
                age ? (user.age = age) : null;
                gender ? (user.gender = gender) : null;

                writeUsers(users);
                responseFormat({
                    res,
                    data:{user},
                    message:"User Updated Successfully"
                });

            } catch (error) {
                responseFormat({
                res,
                statusCode: 500,
                err: error.message,
                message: "Internal Server Error"
            });
            }
        })
    }

    else {
        responseFormat({
            res,
            statusCode: 404,
            message: 'Not Found'
        });
    }
});



server.listen(PORT , () => {
    console.log(`Server is running on :${PORT}`);
});