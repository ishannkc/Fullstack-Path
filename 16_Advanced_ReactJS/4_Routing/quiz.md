1. What is a route/url parameter?
    a method provided by react-router-dom, that extracts the route param in an object

------------
2. Add a route parameter called `productId` to the Route path below:


<Route path="/products/:productId" element={<ProductDetail />} />



------------
3. Add whatever you need to add for the component below to display
   the route parameter in the <h1>



function ProductDetail() {
    return (
        
        <h1>Product detail page goes here</h1>
        {useParams().productId}
    )
}


