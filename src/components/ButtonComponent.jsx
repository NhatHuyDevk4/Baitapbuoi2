import React from 'react'

const ButtonComponent = ({ colorBg, textButton, version, requireIcon = false }) => {

    console.log(version);

    console.log(textButton)
    return (
        version === 1 ? (
            <button style={{ padding: '10px 20px', background: `${colorBg}`, color: '#fff', border: 'none', borderRadius: '5px' }}>
                {textButton ? textButton : 'Nút mặt định'}
            </button>
        ) : (
            <button style={{ padding: '10px 20px', background: `${colorBg}`, color: '#fff', border: 'none', borderRadius: '5px' }}>
                {requireIcon && <span style={{ marginRight: '8px' }}>{textButton}</span>}
            </button>
        )
    )
}

export default ButtonComponent
