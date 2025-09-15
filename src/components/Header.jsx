import React from 'react'

const Header = () => {
    return (
        <div>
            <ul style={{
                background: '#f1f1f1', padding: '10px', margin: '0',
                display: 'flex', listStyleType: 'none', gap: '20px'
            }}>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
        </div>
    )
}

export default Header
