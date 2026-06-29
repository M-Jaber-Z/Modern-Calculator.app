const Left = () =>{
    
    return(
        <div className="bg-blue-800 w-5/10 h-full flex flex-col justify-around text-center text-white items-center rounded-tr-4xl p-4 rounded-br-4xl">
            <h1 className="text-xl font-bold">Your Result</h1>
            <section className="bg-blue-900 w-5/10 h-5/10 rounded-full flex flex-col justify-center items-center gap-5">
                <h1 className="text-6xl">76%</h1>
                <p>out of 100%</p>
            </section>
            <article>
            <h1 className="text-2xl p-1">Nice work! your performence is above average.</h1>
            <p>your results show strong understanding in most areas. With a few topics that could be improved. Keep practicing to increase your score and accuracy.</p>
            </article>
        </div>
    )
}

export default Left