import React from 'react'
import { Link } from 'react-router-dom';

const NavigationBar = () => {
    return (
        <nav>
            <Link to = "/form1">Form1</Link>
            <Link to = "/form2">Form2</Link>
            <Link to = "/form3">Form3</Link>
        </nav>

    )
}

export default NavigationBar;