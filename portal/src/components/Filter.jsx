import { Grid } from "@mui/material"
import { CustomListBox, CustomListBoxSort, CustomTextField } from "./CustomStyle"
import { CATEGORIES, SORT, TYPE } from "../../filterData"


const Filter = ({ dataSearch, handleChange, clearOption }) => {
    return (
        <Grid container marginTop={5}>
            <Grid size={3}>
                <CustomTextField
                    label="Title"
                    variant="outlined"
                    onChange={(e) => handleChange('title', e.target.value)}
                    value={dataSearch.title}
                    className="w-72"
                />
            </Grid>
            <Grid size={3}>
                <CustomListBox
                    value={dataSearch.category}
                    initial={CATEGORIES}
                    onChange={(value) => handleChange('category', value)}
                    title={'Category'}
                    clearOption={() => clearOption('category')}
                />
            </Grid>
            <Grid size={3}>
                <CustomListBox
                    value={dataSearch.type}
                    initial={TYPE}
                    onChange={(value) => handleChange('type', value)}
                    title={'Type'}
                    clearOption={() => clearOption('type')}
                />
            </Grid>
            <Grid size={3}>
                <CustomListBoxSort
                    value={dataSearch.sort}
                    initial={SORT}
                    onChange={(value) => handleChange('sort', value)}
                    title={'Sort By Released'}
                    clearOption={() => clearOption('sort')}
                />
            </Grid>
        </Grid>
    )
}

export default Filter