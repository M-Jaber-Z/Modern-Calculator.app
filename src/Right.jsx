const Right = () => {
    const items = [
        {
            name: 'Restrict',
            num: '72/100'
        },
        {
            name: 'Memory',
            num: '88/100'
        },
        {
            name: 'Verbal',
            num: '65/100'
        },
        {
            name: 'Visual',
            num: '90/100'
        },
        {
            name: 'Logic',
            num: '75/100'
        }
    ]
    return (
        <div className="h-full w-5/10 flex justify-center gap-4.5 flex-col items-center">
            <h1 className="absolute top-22 left-200 text-2xl">summary</h1>
            {items.map((item) => {
                return (
                    <div className="w-8/10 h-10 bg-gray-400 flex justify-around items-center rounded-2xl">
                        <p>{item.name}</p>
                        <p>{item.num}</p>
                    </div>
                )
            })}
            <button className="bg-blue-700 w-4/10 h-9 rounded-2xl text-white">View Results</button>
        </div>
    )
}

export default Right