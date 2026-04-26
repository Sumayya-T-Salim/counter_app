function Button({keyword,...props}){
    return(
        <div>
        <button {...props}>
        {keyword}
        </button>
        </div>
    )
}
export default Button