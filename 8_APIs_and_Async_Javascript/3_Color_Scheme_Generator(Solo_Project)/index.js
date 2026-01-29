document.getElementById('color-form').addEventListener('submit', function(e){
    e.preventDefault()
    
    const colorPickHex  = document.getElementById('color-picker').value
    const colorPick = colorPickHex.replace('#', '');

    const schemeMode  = document.getElementById('scheme-mode').value
    
    console.log(colorPick)
    console.log(schemeMode)

    fetch(`https://www.thecolorapi.com/scheme?hex=${colorPick}&mode=${schemeMode}&count=5`)
        .then(res => res.json())
        .then(data => {
            console.log(data)
        })
})