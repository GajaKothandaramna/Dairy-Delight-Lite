import 
{   
    Select, 
    MenuItem, 
} from "@mui/material";

type myType=
{
  onChange1: (value: string) => void;
  type: string;
  setType: (value: string) => void;
   
}

export function SearchDairy({onChange1,type,setType,}: myType) {


return (    
        <div className="search-align">
            <input type="text" style={{height:30}}  onChange={(e) => onChange1(e.currentTarget.value)}/>
            <Select    value={type}  size="small"
                        onChange={e => setType(e.target.value)}>
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="milk">Milk</MenuItem>
                <MenuItem value="curd">Curd</MenuItem>
                <MenuItem value="yogurt">Yogurt</MenuItem>
                <MenuItem value="cheese">Cheese</MenuItem>
                <MenuItem value="butter">Butter</MenuItem>
                <MenuItem value="paneer">Paneer</MenuItem>
            </Select>
        </div>


   
    // <FormControlLabel
    //         control={<Switch checked={lactoseOnly} 
    //         onChange={e => setLactoseOnly(e.target.checked)}  size="small"/>}
    //         label="Lactose_Free"
    // />
    // </Box>
);
}