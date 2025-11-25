package work.huangxin.share.util.status;

import com.alibaba.fastjson.JSONObject;
import work.huangxin.share.globalException.MyException;


public class ResponseData<T> extends BaseResponse<T> {

    private ResponseData() {
    }


    private ResponseData(CodeEnum code, T data) {
        super(code, data);
    }

    public static <T> ResponseData<T> out(CodeEnum code, T data) {
        return new ResponseData<T>(code, data);
    }


    /**
     * 成功
     *
     * @return
     */
    public static <T> ResponseData<T> success() {
        return success(null);
    }

    /**
     * 成功
     *
     * @param data
     * @return
     */
    public static <T> ResponseData<T> success(T data) {
        ResponseData<T> rs = new ResponseData<>();
        rs.setCode(CodeEnum.SUCCESS.getCode());
        rs.setMsg(CodeEnum.SUCCESS.getMsg());
        rs.setData(data);
        return rs;
    }

    /**
     * 失败
     */
    public static <T> ResponseData<T> error(MyException errorInfo) {
        ResponseData<T> rs = new ResponseData<>();
        rs.setCode(CodeEnum.SUCCESS.getCode());
        rs.setMsg(CodeEnum.SUCCESS.getMsg());
        rs.setData(null);
        return rs;
    }

    /**
     * 失败
     */
    public static <T> ResponseData<T> error(CodeEnum codeEnum) {
        ResponseData<T> rs = new ResponseData<>();
        rs.setCode(codeEnum.getCode());
        rs.setMsg(codeEnum.getMsg());
        rs.setData(null);
        return rs;
    }

    /**
     * 失败
     */
    public static <T> ResponseData<T> error(Integer code, String msg) {
        ResponseData<T> rs = new ResponseData<>();
        rs.setCode(code);
        rs.setMsg(msg);
        rs.setData(null);
        return rs;
    }

    /**
     * 失败
     */
    public static <T> ResponseData<T> error(CodeEnum codeEnum, String msg) {
        ResponseData<T> rs = new ResponseData<>();
        rs.setCode(codeEnum.getCode());
        rs.setMsg(msg);
        rs.setData(null);
        return rs;
    }

    @Override
    public String toString() {
        return JSONObject.toJSONString(this);
    }


}