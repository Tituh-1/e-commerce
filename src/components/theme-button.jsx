export default function ThemeButton({dark, onToggle}) {

    return(
        <button
            className= "theme-button"
            onClick={onToggle}
        >
            {dark ? '☀️' : '🌙'}
        </button>
    )
}

