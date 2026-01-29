let colorsArr = []
document.getElementById('color-form').addEventListener('submit', function(e){
    e.preventDefault()
    
    const colorPickHex  = document.getElementById('color-picker').value
    const colorPick = colorPickHex.replace('#', '');

    const schemeMode  = document.getElementById('scheme-mode').value
    
    // console.log(colorPick)
    // console.log(schemeMode)

    fetch(`https://www.thecolorapi.com/scheme?hex=${colorPick}&mode=${schemeMode}&count=5`)
        .then(res => res.json())
        .then(data => {
            colorsArr = data.colors;
            renderColors()
        })
})

function renderColors(){
    console.log(colorsArr)

    let html = ''
    colorsArr.forEach(function(color){
        html += `
                <div class="color-column">
                <div class="color-swatch" style="background-color: ${color.hex.value};" data></div>
                <p class="hex-code">#${color.hex.clean}</p>
            </div>
        `
    })
    document.getElementById('color-display').innerHTML = html
}


