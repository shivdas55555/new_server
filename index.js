require('dotenv').config();
const express = require('express');

const app=express();

const PORT=3000;

app.get('/',(req,res)=>{
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Notes App</title>

<style>
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:Segoe UI,sans-serif;
}

body{
    min-height:100vh;
    background:linear-gradient(135deg,#667eea,#764ba2,#ff758c);
    display:flex;
    justify-content:center;
    align-items:center;
    padding:40px;
}

.container{
    width:1200px;
}

.heading{
    color:white;
    font-size:45px;
    text-align:center;
    margin-bottom:40px;
    text-shadow:0 4px 10px rgba(0,0,0,.3);
}

.notes{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
    gap:30px;
}

.card{
    position:relative;
    background:rgba(255,255,255,.15);
    backdrop-filter:blur(18px);
    border:1px solid rgba(255,255,255,.2);
    border-radius:22px;
    padding:25px;
    color:white;
    transition:.35s;
    overflow:hidden;
}

.card:hover{
    transform:translateY(-12px) scale(1.03);
    box-shadow:0 20px 35px rgba(0,0,0,.25);
}

.card::before{
    content:"";
    position:absolute;
    top:-50%;
    right:-50%;
    width:220px;
    height:220px;
    background:rgba(255,255,255,.15);
    border-radius:50%;
}

.pin{
    position:absolute;
    top:15px;
    right:18px;
    font-size:24px;
}

h2{
    margin-bottom:15px;
}

p{
    line-height:1.6;
    color:#f2f2f2;
}

.buttons{
    display:flex;
    justify-content:space-between;
    margin-top:25px;
}

button{
    border:none;
    padding:10px 16px;
    border-radius:10px;
    cursor:pointer;
    color:white;
    font-size:15px;
    transition:.3s;
}

.edit{
    background:#4f46e5;
}

.edit:hover{
    background:#4338ca;
}

.delete{
    background:#ef4444;
}

.delete:hover{
    background:#dc2626;
}

.save{
    background:#10b981;
}

.save:hover{
    background:#059669;
}

.yellow{background:rgba(255,223,70,.25);}
.blue{background:rgba(59,130,246,.25);}
.green{background:rgba(34,197,94,.25);}
.red{background:rgba(239,68,68,.25);}
.pink{background:rgba(236,72,153,.25);}
.purple{background:rgba(168,85,247,.25);}
</style>

</head>
<body>

<div class="container">

<h1 class="heading">📝 My Notes</h1>

<div class="notes">

<div class="card blue">
<div class="pin">📌</div>

<h2>Homework</h2>

<p>
Complete React Redux project and submit before tomorrow evening.
</p>

<div class="buttons">
<button class="edit">✏ Edit</button>
<button class="delete">🗑 Delete</button>
<button class="save">✔ Save</button>
</div>
</div>

<div class="card green">
<div class="pin">📍</div>

<h2>Meeting</h2>

<p>
Discuss frontend architecture and API integration with the team.
</p>

<div class="buttons">
<button class="edit">✏ Edit</button>
<button class="delete">🗑 Delete</button>
<button class="save">✔ Save</button>
</div>
</div>

<div class="card pink">
<div class="pin">📍</div>

<h2>Ideas</h2>

<p>
Build a modern Notes App with pinning, colors, markdown support and search.
</p>

<div class="buttons">
<button class="edit">✏ Edit</button>
<button class="delete">🗑 Delete</button>
<button class="save">✔ Save</button>
</div>
</div>

</div>

</div>

</body>
</html>`)
});

app.listen(process.env.PORT,()=>{
  console.log(`server is running on ${PORT}`)
})