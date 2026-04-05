import mongoose,{ Schema} from "mongoose";
import bcrypt from 'bcrypt';

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        minLength: 1,
        maxLength:30
    },
    
    password: {
        type: String,
        required: true,
        minLength:6,
        maxLength:50,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,

    },
    
}, { timestamps: true });

// Pre-save hook to hash the password before saving

userSchema.pre('save', async function () {
    if (!this.isModified('password')) return;

    this.password = await bcrypt.hash(this.password, 10);
});

//compare password method
userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);

export { User };