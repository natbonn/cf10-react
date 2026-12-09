// type A = {
//     title: string;
// }
// type B = {
//     description?: string;
// }
// type Props = A & B;

// interface Props {
//     title: string;
// }
// interface Props {
//     description?: string;
// }

// same as previous - most used ->
interface Props {
    title: string;
    description?: string;   // optional ?
}



const ArrowFunctionalComponentWithPropsType = ({title, description}:Props) => {
    return (
        <>
            <h1 className="text-center text-xl font-bold mt-12">{ title }</h1>
            <p className="text-center text-gray-800">{ description }</p>

        </>
    )
}

export default ArrowFunctionalComponentWithPropsType;