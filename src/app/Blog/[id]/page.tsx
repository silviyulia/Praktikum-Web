import Navbar from "@/app/components/Navbar";

interface BlogProps {
    params: {id: string};

}   
export default function BlogDetails({params}: BlogProps) {
    return (
        <>
        <Navbar />
            <h1>Detail blog dengan ID: {params.id}</h1>
        </>
    )
}
