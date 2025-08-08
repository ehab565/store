function ProImg({product}){
  return(
   
      <div className="img_item">
        <div className="big_img">
          <img id="big-img" src={product.images[0]} alt={product.title} />
        </div>
        <div className="small_img">
          {product.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={product.title}
              onClick={() => (document.getElementById("big-img").src = img)}
            />
          ))}
        </div>
      </div>
  
  )
}
export default ProImg;