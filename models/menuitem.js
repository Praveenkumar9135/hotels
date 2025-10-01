import mongoose from 'mongoose';


const menuSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    taste:{
        type:String,
        enum:['sweet','sour','bitter','salty','spicy'],
    },
    is_drink:{
        type: Boolean,
        default: false
    },
    ingredient:{
        type:[String],
        default:[]
    },
    num_sales:{
        type:Number,
        default:0,
    }

});

const Menuitem = mongoose.model('Menuitem', menuSchema);
export default Menuitem;
