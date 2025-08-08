
const AboutIdPage = ({params}) => {
    console.log(params);
    const { id } = params;
    console.log(id);
    return (
        <div>
            {id && <h1>This is the /about/{id} page</h1>}
        </div>
    )
}

export default AboutIdPage
