import React from 'react'

function Die(props) {
    const styles = {
        backgroundColor: props.isHeld ? '#59E391' : 'white'
    }
  return (
    <>
        <button onClick={props.getId} style={styles}>{props.value}</button>
    </>
  )
}

export default Die