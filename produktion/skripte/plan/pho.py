import sys,json,subprocess,numpy as np,onnxruntime as ort
P='/home/claude/b16/pho/';so=ort.SessionOptions();so.intra_op_num_threads=2;s=ort.InferenceSession(P+'m.onnx',so);V={v:k for k,v in json.load(open(P+'vocab.json')).items()}
for p in sys.argv[1:]:
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ar','16000','-ac','1','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
    x=(x-x.mean())/(x.std()+1e-7);o=s.run(None,{s.get_inputs()[0].name:x[None]})[0][0].argmax(-1)
    r=[];q=-1
    for i in o:
        if i!=q and V[int(i)] not in('<pad>','<s>','</s>','<unk>'): r.append(V[int(i)])
        q=i
    print(p.split('/')[-1],' '.join(r),flush=True)
