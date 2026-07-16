<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AuthController extends Controller {
    public function login(Request $request) {
        $user = User::with(['teacher', 'student'])->where('email', $request->email)->orWhere('username', $request->username)->first();
        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json(['status'=>'error', 'message'=>'Invalid credentials'], 401);
        }
        $token = $user->createToken('auth_token')->plainTextToken;
        return response()->json(['status'=>'success', 'data'=>['user'=>$user, 'token'=>$token]]);
    }

    public function logout(Request $request) {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['status'=>'success', 'message'=>'Logged out']);
    }

    public function profile(Request $request) {
        $user = $request->user()->load(['teacher', 'student.classRoom.homeroomTeacher']);
        return response()->json(['status'=>'success', 'data'=>$user]);
    }
}
