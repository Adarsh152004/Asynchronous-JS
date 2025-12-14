const fs = require('fs');
const superagent = require('superagent');

const readFilePro = file => {
    return new Promise((resolve, reject) => {
        fs.readFile(file, (err, data) => {
            if(err) reject('I could not find that file 😢');
            resolve(data);
        });
    });
};

const writeFilePro = (file, data) => {
    return new Promise((resolve, reject) => {
        fs.writeFile(file, data, err => {
            if(err) reject('Could not write file 😢');
            resolve('success');
        });
    });
};


///////////////////////////////////////////////////////////
// By using fs.readFile() with promise

// readFilePro(`${__dirname}/dog.txt`).then(data => {
//     console.log(`Bread: ${data}`);

//     superagent
//         .get(`https://dog.ceo/api/breed/${data}/images/random`)
//         .then(res => {  
//             console.log(res.body.message);

//             fs.writeFile('dog-img.txt', res.body.message, err => {
//                 if(err) return console.log(err.message);  
//                 console.log('Random dog image saved to file!');
//             });
//         }).catch(err => {
//             console.log(err.message);
//         });
// });

///////////////////////////////////////////////////////////
// By using fs.readFile() with callback

// fs.readFile(`${__dirname}/dog.txt`, (err, data) => {
//     console.log(`Bread: ${data}`);

//     superagent
//         .get(`https://dog.ceo/api/breed/${data}/images/random`)
//         .then(res => {  
//             console.log(res.body.message);

//             fs.writeFile('dog-img.txt', res.body.message, err => {
//                 if(err) return console.log(err.message);  
//                 console.log('Random dog image saved to file!');
//             });
//         }).catch(err => {
//             console.log(err.message);
//         });
// });

/*
///////////////////////////////////////////////////////////
// Building Promises then chaining them
readFilePro(`${__dirname}/dog.txt`).then(data => {
    console.log(`Bread: ${data}`);
    
     return superagent.get(`https://dog.ceo/api/breed/${data}/images/random`)
        })
        .then(res => {  
            console.log(res.body.message);
            return writeFilePro('dog-img.txt', res.body.message);
        })
        .then(() => {
            console.log('Random dog image saved to file!');
        }).catch(err => {
            console.log(err.message);
});
*/


///////////////////////////////////////////////////////////
// Async/Await
// const getDogPic = async () => {
//     try{
//    const data =  await readFilePro(`${__dirname}/dog.txt`);
//     console.log(`Bread: ${data}`);

//     const res = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
//     console.log(res.body.message);

//     await writeFilePro('dog-img.txt', res.body.message);
//     console.log('Random dog image saved to file!');
//     }
//     catch(err){
//         console.log(err);

//         throw(err); // This will stop the execution of the function
//     }
//     return '2: READY 🐶';
// };

//Waiting for multiple promises simultaneously
const getDogPic = async () => {
    try{
   const data =  await readFilePro(`${__dirname}/dog.txt`);
    console.log(`Bread: ${data}`);

    const res1Pro = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
    const res2Pro = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
    const res3Pro = await superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);

    const all = await Promise.all([res1Pro, res2Pro, res3Pro]);
    const imgs = all.map(el => el.body.message);
    console.log(imgs);

    await writeFilePro('dog-img.txt', imgs.join('\n'));
    console.log('Random dog image saved to file!');
    }
    catch(err){
        console.log(err);

        throw(err); // This will stop the execution of the function
    }
    return '2: READY 🐶';
};

// Calling the async function
(async () => {
    try {
    console.log('1: Will get dog pics!');
    const x = await getDogPic();
    console.log(x);
    console.log('3: Done getting dog pics!');
    } catch(err) {
        console.log('ERROR 💥');
    };
})();

/*
// By using then and catch
console.log('1: Will get dog pics!');
getDogPic().then(x => {
    console.log(x);
    console.log('3: Done getting dog pics!');
}).catch(err => {
    console.log('ERROR 💥');
});
*/