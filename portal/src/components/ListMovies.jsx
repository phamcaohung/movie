import Grid from '@mui/material/Grid';
import axios from 'axios';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import useSWR, { mutate } from 'swr';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/CheckCircle';
import { API_URL } from '../../filterData';
import Filter from './Filter';
import { CustomChip } from './CustomStyle';


const fetcher = url => axios.get(url).then(res => res.data).catch(e => console.log(e.message))

const ListMovies = () => {
    const navigate = useNavigate()
    const [dataSearch, setDataSearch] = useState({
        category: "",
        type: "",
        pageSize: 8,
        title: "",
        sort: 0
    })
    const [show, setShow] = useState(false)
    const { data } = useSWR(API_URL, fetcher, {
        dedupingInterval: 5 * 60 * 1000
    })
    const [movie, setMovie] = useState([])

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`)
            setShow(true)
            mutate(API_URL)
        } catch (e) {
            console.log(e.message)
        }
    }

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
        <div className='pb-20 bg-[#111827] pt-5 text-white'>
            <div
                className={`
                    fixed top-0 left-1/2 -translate-x-1/2 mt-5 transition-all duration-500
                    z-50 ${show ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'} 
                `}
            >
                <Alert
                    icon={<CheckIcon fontSize="large" />}
                    severity="success"
                    className="w-[600px] flex justify-center items-center"
                >
                    <div className="flex justify-center items-center">
                        <h3 className="text-2xl mr-5">
                            Deleted Movie Successfully
                        </h3>
                        <button
                            className="py-2 px-5 rounded-xl bg-green-600 cursor-pointer"
                            onClick={() => setShow(false)}
                        >
                            <a className="text-2xl font-bold text-white">OK</a>
                        </button>
                    </div>
                </Alert>
            </div>
            <div className="px-25">
                <Filter
                    dataSearch={dataSearch}
                    handleChange={handleChange}
                    clearOption={clearOption}
                />
            </div>
            <Grid
                container
                marginTop={5}
                textAlign={"center"}
                spacing={5}
            >
                <Grid size={4}>
                    <h2>Poster</h2>
                </Grid>
                <Grid size={2}>
                    <h2>Title</h2>
                </Grid>
                <Grid size={2}>
                    <h2>Type</h2>
                </Grid>
                <Grid size={2}>
                    <h2>Released</h2>
                </Grid>
                <Grid size={1}>
                    <h2>Edit</h2>
                </Grid>
                <Grid size={1}>
                    <h2>Delete</h2>
                </Grid>
            </Grid>

            {movie?.map((item) => (
                <Grid
                    container
                    marginTop={5}
                    spacing={5}
                    textAlign={"center"}
                    alignItems={"center"}
                    borderColor={"black"}
                    borderTop={"solid"}
                    borderBottom={"solid"}
                    key={item._id}
                >
                    <Grid size={4} className="flex justify-center">
                        <img
                            src={item.poster}
                            alt=""
                            className='w-full h-80'
                        />
                    </Grid>
                    <Grid size={2}>
                        <h3 className='text-2xl font-semibold'>{item.title}</h3>
                        <div className='flex justify-center mt-5'>
                            {item?.category.map((cate) => (
                                <div className='flex flex-wrap' key={cate}>
                                    <CustomChip name={cate} />
                                </div>
                            ))}
                        </div>
                    </Grid>
                    <Grid size={2}>
                        <h3 className='text-2xl font-semibold'>{item.type}</h3>
                    </Grid>
                    <Grid size={2}>
                        <h3 className='text-2xl font-semibold'>
                            {dayjs(item.released).format("D MMMM YYYY")}
                        </h3>
                    </Grid>
                    <Grid size={1}>
                        <EditIcon
                            fontSize='large'
                            color='primary'
                            className='cursor-pointer'
                            onClick={() => navigate(`/create-movie/${item._id}`)}
                        />
                    </Grid>
                    <Grid size={1}>
                        <DeleteIcon
                            fontSize='large'
                            color='error'
                            onClick={() => handleDelete(item._id)}
                            className='cursor-pointer'
                        />
                    </Grid>
                </Grid>
            ))}
        </div>
    )
}

export default ListMovies