import * as React from 'react';
import {jest, describe, expect, it, afterEach} from '@jest/globals';
import {shallow} from 'enzyme';
import {FormattedMessage} from 'react-intl';

import {setActiveRinger, Ringer, RingInfo} from 'ring';

import {RingNotice} from './ring_notice';

describe('RingNotice', () => {
    const theme = {buttonBg: '#166de0', centerChannelBg: '#ffffff', centerChannelColor: '#3d3c40'} as any;
    const meeting: RingInfo = {channelId: 'town', postId: 'meeting-post', userId: 'bob', topic: 'Daily'};

    afterEach(() => {
        setActiveRinger(null);
    });

    function setup(ring: RingInfo | null) {
        let current = ring;
        const stop = jest.fn(() => {
            current = null;
        });
        const notify = jest.fn();
        setActiveRinger({stop, currentRing: () => current, ringingPostId: () => current && current.postId} as unknown as Ringer, notify);
        const navigate = jest.fn();
        const names = jest.fn(() => ({creatorName: 'bob', channelName: 'Town Square'}));
        const wrapper = shallow(
            <RingNotice
                theme={theme}
                teamName='test'
                names={names}
                navigate={navigate}
            />
        );
        return {wrapper, stop, notify, navigate};
    }

    it('shows nothing while nothing rings', () => {
        const {wrapper} = setup(null);
        expect(wrapper.isEmptyRender()).toBe(true);
    });

    it('shows who calls, the topic and the channel, and goes to the meeting without stopping the ring', () => {
        const {wrapper, stop, navigate} = setup(meeting);
        expect(wrapper.find(FormattedMessage).filterWhere((m: any) => m.prop('id') === 'jitsi.ring-notice').prop('values')).toEqual({creator: 'bob'});
        expect(wrapper.text()).toContain('Daily · Town Square');
        wrapper.find('button.btn-primary').simulate('click');
        expect(navigate).toHaveBeenCalledWith('/test/pl/meeting-post');
        expect(stop).not.toBeCalled();
    });

    it('mutes the ring in all the user\'s apps and hides', () => {
        const {wrapper, stop, notify} = setup(meeting);
        const mute = wrapper.find(FormattedMessage).filterWhere((m: any) => m.prop('id') === 'jitsi.mute-ring').renderProp('children')('Mute the ring');
        mute.find('button').simulate('click');
        expect(stop).toHaveBeenCalledTimes(1);
        expect(notify).toHaveBeenCalledTimes(1);
        wrapper.update();
        expect(wrapper.isEmptyRender()).toBe(true);
    });
});
