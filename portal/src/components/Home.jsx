import axios from 'axios';
import dayjs from 'dayjs';
import useSWR from 'swr';
import Grid from '@mui/material/Grid';
import Chip from "@mui/material/Chip"
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Filter from './Filter';
import { API_URL } from '../../filterData';
import { CustomChip } from './CustomStyle';

const fetcher = url => axios.get(url).then(res => res.data).catch(e => console.log(e.message))

const Home = () => {
    const navigate = useNavigate()
    const [paramSearch] = useSearchParams()
    const categoryParam = paramSearch.get("category")
    const [dataSearch, setDataSearch] = useState({
        category: categoryParam || "",
        type: "",
        pageSize: 8,
        title: "",
        sort: 0
    })
    const { data } = useSWR(API_URL, fetcher, {
        dedupingInterval: 5 * 60 * 1000
    })
    const [movie, setMovie] = useState([])

    const handleChange = (key, value) => {
        setDataSearch((prev) => ({
            ...prev,
            [key]: value
        }))
    }

    const clearOption = (name) => {
        setDataSearch((prev) => ({
            ...prev,
            [name]: ""
        }))
    }

    useEffect(() => {
        if (dataSearch.title || dataSearch.category || dataSearch.type || dataSearch.sort) {
            console.log("search: ", dataSearch);
            const timer = setTimeout(async () => {
                try {
                    const res = await axios.get(`
                        ${API_URL}/search?title=${dataSearch.title}&category=${dataSearch.category}&type=${dataSearch.type}&pageSize=${dataSearch.pageSize}&sort=${dataSearch.sort}`)
                    setMovie(res.data)
                } catch (e) {
                    console.log(e.message);
                }
            }, 200)

            return () => clearTimeout(timer)
        }
        if (data) {
            setMovie(data)
        }
    }, [dataSearch, data])

    return (
        <div className="bg-[#111827] h-full pt-1 pb-30 text-white px-20">
            <Filter
                dataSearch={dataSearch}
                handleChange={handleChange}
                clearOption={clearOption}
            />
            {movie.length === 0 ? (
                <div className='h-[650px] flex justify-center items-center'>
                    <h3 className='text-3xl'>Not Found Movie</h3>
                </div>
            ) : (
                <Grid container spacing={4}>
                    {movie?.map((item) => (
                        <Grid
                            size={3}
                            key={item._id}
                        >
                            <div
                                key={item.id}
                                className="
                                cursor-pointer items-center rounded-lg shadow-lg overflow-hidden 
                                h-full border pt-10 mt-10 hover:bg-white/10 
                            "
                                onClick={() => navigate(`/movie/${item._id}`)}
                            >
                                <img
                                    className='h-64 w-full object-cover hover:scale-90 transition duration-300 ease-in-out'
                                    alt=""
                                    src={item.poster}
                                />

                                <hr className="bg-slate-400 w-full" />

                                <div className="mt-5 px-4">
                                    <div className="flex justify-center h-[5rem] items-center">
                                        <h3 className="font-bold text-3xl break-words text-center">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <div className='flex justify-center py-5'>
                                        {item?.category.map((cate) => (
                                            <div className='flex flex-wrap' key={cate}>
                                                <CustomChip name={cate}/>
                                            </div>
                                        ))}
                                    </div>
                                    <h4 className="font-semibold text-2xl flex justify-center mt-5">
                                        Released: {dayjs(item.released).format("D MMMM YYYY")}
                                    </h4>
                                    <h4 className="font-semibold text-2xl flex justify-center mt-5">
                                        {item.type}
                                    </h4>
                                </div>
                            </div>
                        </Grid>

                    ))}
                </Grid>
            )}


        </div>
    )
}

export default Home