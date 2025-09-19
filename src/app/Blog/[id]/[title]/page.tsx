import Navbar from "@/app/components/Navbar";
import BlogCard from "./Components/BlogCard";
interface BlogProps {
    params: {id: string; title: string};

}   
export default function BlogDetails({params}: BlogProps) {
    return (
        <>
            <Navbar />
            <BlogCard id={params.id} title={params.title} />
        </>
    );
}
