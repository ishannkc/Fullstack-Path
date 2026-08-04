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


1. What is the primary reason to use a nested route?
    If we are using a shared UI


2. What is a "Layout Route"?
    parent route of a nested route that just contains portions of the UI that will be shared. (uses an Outlet component)


3. What does the <Outlet /> component do? When do you use it?
    It renders the element components of a children route, to which ever route we visit
    We can use it for shared UI and for the ordering of our UI with Layout Routes and the children route


4. What is an "Index Route"?
    default route that points to the parents route path

