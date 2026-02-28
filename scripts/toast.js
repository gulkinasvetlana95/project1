export default function showToast(data){
    const toast = document.createElement('div')
     
    toast.classList.add('toast')

     toast.classList.add(`toast--${data.type}`)

     const title = document.createElement('p')
     const text = document.createElement('p')

     title.textContent = data.title
     text.textContent = data.text

     toast.append(title, text)
     document.body.append(toast)

setInterval(()=>{
    toast.remove()
}, data.time || 3000)
    
}
