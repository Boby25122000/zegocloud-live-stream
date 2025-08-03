import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { useParams, useSearchParams } from 'react-router-dom';
import { useEffect, useRef } from 'react';

const Room = () => {
    const {roomId} = useParams();
    const [searchParams] = useSearchParams();
    const role_str = searchParams.get('role') || 'audience';
    const containerRef = useRef<HTMLDivElement>(null);
    const initializeRef = useRef(false);

    const appID = 480918168;
    const serverSecret = "5245866e180033b024af1646b65befb9";
    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret, roomId || '', Date.now().toString(), 'boby');

    const role =
    role_str === 'Host'
      ? ZegoUIKitPrebuilt.Host
      : role_str === 'Cohost'
      ? ZegoUIKitPrebuilt.Cohost
      : ZegoUIKitPrebuilt.Audience;

      const sharedLinks: {name: string, url: string}[] = [];

  if (role === ZegoUIKitPrebuilt.Host || role === ZegoUIKitPrebuilt.Cohost) {
    sharedLinks.push({
      name: 'Join as co-host',
      url:
        window.location.protocol + '//' + 
        window.location.host + window.location.pathname +
        '?roomId=' +
        roomId +
        '&role=Cohost',
    });
  }
  sharedLinks.push({
    name: 'Join as audience',
    url:
     window.location.protocol + '//' + 
     window.location.host + window.location.pathname +
      '?roomId=' +
      roomId +
      '&role=Audience',
  });

    const myMeeting = async (element: HTMLDivElement) => {
      // Create instance object from Kit Token.
      const zp = ZegoUIKitPrebuilt.create(kitToken);
      // start the call
      zp.joinRoom({
        container: element,
        scenario: {
          mode: ZegoUIKitPrebuilt.LiveStreaming,
          config: {
            role,
          },
        },
        sharedLinks,
      });
  };

  useEffect(() => {
    if(!roomId){
        // log error
        return;
    }
    if(initializeRef.current){
        return;
    }
    if(containerRef.current){
        initializeRef.current = true;
        myMeeting(containerRef.current);
    }
  }, [roomId])


  return (
    <div ref={containerRef} style={{ width: '100%', height: '100vh' }} >
        
    </div>
  )
}

export default Room