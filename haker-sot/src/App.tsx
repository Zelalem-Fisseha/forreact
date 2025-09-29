
import './App.css'


const list =[
    {
        title: 'React',
        url:'https://reactjs.org/',
        author:' jordan',
        num_comments: 3,
        points:4,
        objectId:0,
    },
    {
        title: 'Redux',
        url:'https://reduxjs.org/',
        author:' jordan',
        num_comments: 3,
        points:5,
        objectId:1,
    }
]

function App() {


    return (
        <>

        <div>
            <h1> my hacker stories</h1>
            <label htmlFor=" search"> Search:</label>
            <input id=" search" type="text" placeholder="Search" />
        </div>




















    {/*        <h1> {welcome.title}</h1>*/}
    {/*        <label htmlFor=" search"> Search:</label>*/}
    {/*        <input id="search" type="text"  />*/}
    {/*        const exponentialNumbers= numbers.map(function(number)){*/}
    {/*            return number*number;*/}
    {/*    };*/}
    {/*console.log(exponentialNumbers);*/}

        </>
    )
}

export default App
