import {useState, useRef} from 'react'
import {Image as ImageIcon} from 'lucide-react'

function upload(){
    const fileInputRef = useRef(null)
    const [preview, setPreview] = useState(null)
    const [formData, setFormData] = useState({
        name: "",
        team: "",
        type: "",
        price: "",
        sizes: ""
    })
    const handleIconClick = (e) =>{
         e.preventDefault()
        fileInputRef.current?.click();
    }
    const handleImageChange =(e)=>{
       
        const file = e.target.files[0]

        if(!file) return;

        const fileUrl = URL.createObjectURL(file)
        setPreview(fileUrl)

        console.log(formData)
    }
    const handleChange=(e)=>{
        const {name, value} = e.target

        setFormData(prev=> ({...prev, [name]: value}))
    }
    const handleFormSubmit=(e)=>{
        e.preventDefault()
        console.log(formData)
    }
    return(
    <>
      <div>
        <form action="">
              <h4>Add collection</h4>
         <div>
            <label htmlFor="">Name:</label>
            <input 
                type="text" 
                name="name" 
                id="nameOfCollection" 
                onChange={handleChange}/>
         </div>
         <div>
            <label htmlFor="">Team:</label>
            <input 
                type="text" 
                name="team" 
                id="teamOfCollection"
                onChange={handleChange} />
         </div>
         <div>
            <label htmlFor="">Price:</label>
            <input 
                type="text" 
                name="price" 
                id="priceOfCollection" 
                onChange={handleChange}/>
         </div>
         <div>
            <label htmlFor="">Image:</label>
            <input 
                type="text" 
                name="image" 
                id="imageOfCollection" 
                onChange={handleChange}/>
         </div>
         <div>
            <label htmlFor="">Sizes:</label>
            <input 
                type="text" 
                name="sizes" 
                id="sizesOfCollection" 
                onChange={handleChange}/>
         </div>
        
            <input type="file" 
            ref={fileInputRef}
            accept='image/*'
            onChange={handleImageChange}
            style= {{display:'none'}}
         />
         <button 
             onClick={handleIconClick}>image <ImageIcon size={10}/>
         </button><br/>
        
         
         <button onClick={handleFormSubmit}>submit</button>
        </form>

       {preview? (
        <img src={preview} alt='preview' width='100' height='100' style={{objectFit:"cover"}} />):
        (<ImageIcon size={32}/>
       )}
      </div>
    </>);
}

export default upload