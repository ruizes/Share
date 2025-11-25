package work.huangxin.share.util.status;

/**
 * 基本响应封装
 */
public class BaseResponse<T> {

    /**
     * 响应码
     */
    private Integer code;

    /**
     * 响应消息
     */
    private String msg;

    /**
     * 响应数据
     */
    private T data;


    protected BaseResponse() {
    }


    protected BaseResponse(CodeEnum code) {
        this.code = code.getCode();
        this.msg = code.getMsg();
    }


    protected BaseResponse(CodeEnum code, T data) {
        this.code = code.getCode();
        this.msg = code.getMsg();
        this.data = data;
    }


    public static BaseResponse out(CodeEnum code) {
        return new BaseResponse(code);
    }


    public static <T> BaseResponse<T> out(CodeEnum code, T data) {
        return new BaseResponse<>(code, data);
    }


    public Integer getCode() {
        return code;
    }


    public void setCode(Integer code) {
        this.code = code;
    }


    public String getMsg() {
        return msg;
    }


    public void setMsg(String msg) {
        this.msg = msg;
    }


    public T getData() {
        return data;
    }


    public void setData(T data) {
        this.data = data;
    }
}

