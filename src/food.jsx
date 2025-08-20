function food(){
    const food1 = 'Biryani';
    const food2 = 'Piza';
    return(
        <div>
            <ol>
                <li>Mutton</li>
                <li>{food1}</li>
                <li>{food2.toUpperCase()}</li>

            </ol>
        </div>
    )

}
export default food;