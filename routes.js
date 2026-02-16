const express = require('express');
const app = express();

//root routs

app.get("/",(req,res)=>{
  res.send("jay shre ram");
});

//get all product
app.get('/products',(req,res)=>{
  const products = [
    {
      id : 1,
      label : 'product 1'
    },
    {
      id : 2,
      label : 'product 2'
    },
    {
      id : 3,
      label : 'product 3'
    }
  ];

  res.json(products);
});

//get a single product
app.get('/products/:productId', (req,res)=>{
  console.log("req.param", req.params);
  
  const productId = parseInt(req.params.productId)
  const products = [
    {
      id : 1,
      label : 'product 1'
    },
    {
      id : 2,
      label : 'product 2'
    },
    {
      id : 3,
      label : 'product 3'
    }
  ];

  const getSiglePeoduct = products.find(product => product.id === productId);

  if(getSiglePeoduct){
    res.json(getSiglePeoduct)
  }else{
    res.status(404).send('product is not found please try with different id');
  }
});

const port = 3000;
app.listen(port, ()=>{
    console.log(`server is now running at port ${port}`);

})