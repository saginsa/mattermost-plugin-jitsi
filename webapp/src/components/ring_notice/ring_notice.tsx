import * as React from 'react';
import {FormattedMessage} from 'react-intl';
import {Theme} from 'mattermost-redux/types/preferences';
import {makeStyleFromTheme, changeOpacity} from 'mattermost-redux/utils/theme_utils';

import Svgs from 'constants/svgs';
import {currentRing, RingInfo, stopRinging, subscribeRing} from 'ring';

export type Names = {
    creatorName: string,
    channelName: string, // empty for direct and group messages
};

export type Props = {
    theme: Theme,
    teamName: string,

    // names resolves the caller and the channel of the ringing meeting from the store.
    names: (ring: RingInfo) => Names,
    navigate?: (path: string) => void,
};

type State = {
    ring: RingInfo | null,
};

function defaultNavigate(path: string) {
    const w = window as any;
    if (w.WebappUtils && w.WebappUtils.browserHistory) {
        w.WebappUtils.browserHistory.push(path);
    } else {
        window.location.assign((w.basename || '') + path);
    }
}

// RingNotice floats over any screen while a meeting rings, so the user who hears the ring finds the
// meeting (it may be in another channel or team) or mutes the ring without looking for the post.
export class RingNotice extends React.PureComponent<Props, State> {
    unsubscribe?: () => void;

    constructor(props: Props) {
        super(props);
        this.state = {ring: currentRing()};
    }

    componentDidMount() {
        this.unsubscribe = subscribeRing(this.update);
        this.update();
    }

    componentWillUnmount() {
        if (this.unsubscribe) {
            this.unsubscribe();
        }
    }

    update = () => {
        this.setState({ring: currentRing()});
    };

    // Going to the meeting does not stop the ring: the post there has Join Meeting and mute.
    goToMeeting = () => {
        const ring = this.state.ring;
        if (!ring || !ring.postId) {
            return;
        }
        (this.props.navigate || defaultNavigate)(`/${this.props.teamName}/pl/${ring.postId}`);
    };

    mute = () => {
        stopRinging();
        this.update();
    };

    render() {
        const ring = this.state.ring;
        if (!ring) {
            return null;
        }
        const style = getStyle(this.props.theme);
        const {creatorName, channelName} = this.props.names(ring);

        return (
            <div
                style={style.notice}
                role='alert'
            >
                <i
                    style={style.icon}
                    dangerouslySetInnerHTML={{__html: Svgs.VIDEO_CAMERA_3}}
                />
                <div style={style.text}>
                    <div style={style.title}>
                        <FormattedMessage
                            id='jitsi.ring-notice'
                            defaultMessage='{creator} is calling you to a meeting'
                            values={{creator: creatorName}}
                        />
                    </div>
                    <div style={style.details}>
                        {ring.topic}
                        {channelName ? ` · ${channelName}` : ''}
                    </div>
                </div>
                <button
                    type='button'
                    className='btn btn-sm btn-primary'
                    style={style.goButton}
                    onClick={this.goToMeeting}
                >
                    <FormattedMessage
                        id='jitsi.ring-go-to-meeting'
                        defaultMessage='Go to meeting'
                    />
                </button>
                <FormattedMessage
                    id='jitsi.mute-ring'
                    defaultMessage='Mute the ring'
                >
                    {(...text: React.ReactNode[]) => (
                        <button
                            type='button'
                            className='btn btn-sm btn-tertiary'
                            style={style.muteButton}
                            title={text.join('')}
                            aria-label={text.join('')}
                            onClick={this.mute}
                        >
                            <i
                                style={style.muteIcon}
                                dangerouslySetInnerHTML={{__html: Svgs.SPEAKER_OFF}}
                            />
                        </button>
                    )}
                </FormattedMessage>
            </div>
        );
    }
}

const getStyle = makeStyleFromTheme((theme) => {
    return {
        notice: {
            position: 'fixed',
            top: '56px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1040,
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            maxWidth: 'calc(100vw - 32px)',
            padding: '10px 12px 10px 16px',
            borderRadius: '8px',
            border: `1px solid ${changeOpacity(theme.centerChannelColor, 0.16)}`,
            borderLeft: `4px solid ${theme.buttonBg}`,
            background: theme.centerChannelBg,
            color: theme.centerChannelColor,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.24)'
        },
        icon: {
            display: 'inline-flex',
            fill: theme.buttonBg
        },
        text: {
            minWidth: 0
        },
        title: {
            fontWeight: 600,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
        },
        details: {
            fontSize: '12px',
            opacity: 0.72,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
        },
        goButton: {
            whiteSpace: 'nowrap'
        },
        muteButton: {
            display: 'inline-flex',
            alignItems: 'center',
            padding: '0 10px'
        },
        muteIcon: {
            display: 'inline-flex',
            fill: 'currentColor'
        }
    };
});
